export const projectsImgs = Object.entries(
  import.meta.glob(
    "../assets/projects/*.{png,jpg,jpeg,webp,avif}",
    {
      eager: true,
      query: "?url",
      import: "default",
    }
  )
)
  .sort(([a], [b]) =>
    a.localeCompare(b, undefined, { numeric: true })
  )
  .map(([, src]) => src);