#!/usr/bin/env sh
#
# Publish the production build to the `build` branch.
#
# The `build` branch holds ONLY the compiled output: the contents of dist/ sit at
# the branch root and nothing else — no source, no config, no node_modules. Each
# run replaces the branch with a single fresh orphan commit, so source history
# never lands on it and it never accumulates cruft.
#
#   npm run deploy:build            # rebuild the branch locally
#   npm run deploy:build -- --push  # rebuild, then force-push origin/build
#
set -eu

BRANCH="build"
WORKTREE=".build-worktree"
PUSH="0"
[ "${1:-}" = "--push" ] && PUSH="1"

ROOT="$(git rev-parse --show-toplevel)"
cd "$ROOT"

# A dirty tree would make the recorded source SHA meaningless.
if [ -n "$(git status --porcelain)" ]; then
	echo "error: working tree has uncommitted changes — commit or stash first." >&2
	exit 1
fi

SRC_REF="$(git rev-parse --abbrev-ref HEAD)"
SRC_SHA="$(git rev-parse --short HEAD)"

# Without the key the contact form only opens the visitor's email app, so don't publish that.
if ! node -e "import('vite').then(({ loadEnv }) => process.exit(loadEnv('production', '.', 'VITE_').VITE_WEB3FORMS_KEY?.trim() ? 0 : 1))"; then
	echo "error: VITE_WEB3FORMS_KEY is not set — add it to .env (see .env.example)." >&2
	exit 1
fi

# 1. Fresh production build.
npm run build

# 2. Attach a scratch worktree carrying a brand-new orphan `build` branch.
git worktree remove --force "$WORKTREE" 2>/dev/null || true
rm -rf "$ROOT/$WORKTREE"
git branch -D "$BRANCH" 2>/dev/null || true
git worktree add --detach "$WORKTREE" >/dev/null
(
	cd "$ROOT/$WORKTREE"
	git checkout --orphan "$BRANCH" >/dev/null 2>&1
	git rm -rf . >/dev/null 2>&1 || true          # clear index + carried-over files
	cp -R "$ROOT/dist/." .                        # build output -> branch root
	git add -A
	git commit -q -m "build from ${SRC_REF} @ ${SRC_SHA}"
)

# 3. Detach the worktree; the `build` branch stays.
git worktree remove --force "$WORKTREE"

if [ "$PUSH" = "1" ]; then
	git push --force origin "$BRANCH"
	echo "pushed origin/${BRANCH} (build from ${SRC_REF} @ ${SRC_SHA})."
else
	echo
	echo "build branch rebuilt from ${SRC_REF} @ ${SRC_SHA}."
	echo "publish it with:  git push --force origin ${BRANCH}"
fi
