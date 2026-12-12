

const Image = (props) => {

  const {
    className,
    src,
    alt = "image",
    width = "100px",
    height = "100px",
    loading = "lazy",
  } = props


  return (
    <img
      className={className}
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
    />
  )

}

export default Image;