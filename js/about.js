import {aboutJson} from '../data/about-data.js'

const missionVisionParentDiv = document.getElementById("mission-vision")

if (missionVisionParentDiv) {
  const missionParagraph = document.createElement("p")
  missionParagraph.textContent = aboutJson.mission
  const visionParagraph = document.createElement("p")
  visionParagraph.textContent = aboutJson.vision
  missionVisionParentDiv.replaceChildren(missionParagraph, visionParagraph)
}