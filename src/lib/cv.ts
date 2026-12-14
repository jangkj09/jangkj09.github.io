import fs from "node:fs"
import YAML from "yaml"

export interface CvBullets {
  bullets?: string[]
}

export interface CvProject extends CvBullets {
  name: string
}

export interface CvExperience extends CvBullets {
  role: string
  org: string
  /** Omitted for research experience, which is shown without dates on purpose. */
  period?: string
  projects?: CvProject[]
}

export interface CvData {
  title: string
  location: string
  education: { institution: string; degree: string; advisor?: string }[]
  research_interests: string
  appointments: CvExperience[]
  research_experience: CvExperience[]
  funding: { title: string; detail: string }[]
  patents: { title: string; detail: string }[]
  talks: { title: string; venue: string; date: string }[]
  awards: string[]
  service: string[]
  skills: { label: string; value: string }[]
}

const CV_PATH = "src/content/cv.yaml"

export function getCv(): CvData {
  const data = YAML.parse(fs.readFileSync(CV_PATH, "utf-8")) as CvData | null
  if (!data) throw new Error(`Failed to read ${CV_PATH}`)
  return data
}
