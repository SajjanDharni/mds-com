// Shows an image from public/images, referred to by file name in the content files.
export default function ContentImage({ file, alt, className = '', ...props }) {
  return <img src={`/images/${file}`} alt={alt} className={className} {...props} />
}
