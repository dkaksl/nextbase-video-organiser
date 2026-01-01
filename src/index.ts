import { mkdirSync, readdir, readdirSync, renameSync } from 'node:fs'

const VIDEO_DIR = '/mnt/d/videos/dashcam/VIDEO'

const main = () => {
  console.log('scanning video dir for unorganised files')
  const files = readdirSync(VIDEO_DIR, { withFileTypes: true })
  const dates = new Set<string>()
  console.log('collecting dates from files')
  for (const file of files.filter((f) => !f.isDirectory())) {
    dates.add(file.name.split('_')[0])
  }

  console.log('collecting dates from directories')
  for (const dir of files.filter((f) => f.isDirectory())) {
    dates.add(dir.name)
  }

  console.log('processing dates detected when scanning')
  for (const date of dates) {
    const dateFolder = `${VIDEO_DIR}/${date}`
    console.log(`creating date ${dateFolder} and moving relevant files`)
    mkdirSync(dateFolder, { recursive: true })
    files
      .filter((f) => f.isFile())
      .filter((f) => f.name.startsWith(date))
      .forEach((f) =>
        renameSync(`${VIDEO_DIR}/${f.name}`, `${dateFolder}/${f.name}`)
      )

    console.log(
      `creating fr and re directories under ${dateFolder} and moving relevant files`
    )
    const frFolder = `${dateFolder}/fr`
    mkdirSync(frFolder, { recursive: true })
    const reFolder = `${dateFolder}/re`
    mkdirSync(reFolder, { recursive: true })
    const dateFolderFiles = readdirSync(dateFolder, { withFileTypes: true })
    dateFolderFiles
      .filter((f) => f.isFile())
      .filter((f) => f.name.includes('_FR'))
      .forEach((f) =>
        renameSync(`${dateFolder}/${f.name}`, `${frFolder}/${f.name}`)
      )

    dateFolderFiles
      .filter((f) => f.isFile())
      .filter((f) => f.name.includes('_RE'))
      .forEach((f) =>
        renameSync(`${dateFolder}/${f.name}`, `${reFolder}/${f.name}`)
      )
  }
}

main()
