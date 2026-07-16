import "./Projects.css";
import blynk from "../TR.jpg";
import esp32 from "../image copy.png";
import matlab from "../image.png";
import aes_1 from "../image copy 2.png"
import aes_2 from "../image copy 3.png"
import aws_ from "../image copy 4.png"

const projects = [
  {
    id: 1,
    title: "DEEPWELL HAZARDOUS GAS DETECTOR USING IOT",
    description: "This project proposes an IoT-based deep well hazardous gas detection system for real-time monitoring and early warning.",
    img: blynk,
    links: "https://github.com/NarayananN-2004/DEEP_WELL_HAZARD_GAS_DETECTION/tree/main"
  },
  {
    id: 2,
    title: "ESP32 entertainment Bot",
    description: "this is a desktop bot used for enterainment purpose with amazing features!",
    img: esp32,
    links: "https://github.com/NarayananN-2004/ESP32_Entertainment_BOT"
  },
  {
    id: 3,
    title: "MATLAB VOICE CONTROLLED BOT",
    description: "THIS CAR IS CONTROLLED USING THE VOICE COMMANDS THROUGH MATLAB!",
    img: matlab,
    links: "https://github.com/NarayananN-2004/MATLAB_CAR"
  },
  {
    id: 4,
    title: "AES ENCRYPTION USING ESP32 CAM ",
    description: "This project is about capturing images using esp32 cam module and encrypting them using AES algorithm. NIT TRICHY",
    img: aes_1,
    links: "https://github.com/NarayananN-2004/AES"
  },
  {
    id: 5,
    title: "SENSORS DATA ENCRYPTION AND DECRYPTION USING ESP32 WROOM",
    description: "This project is about capturing sensor readings using esp32 and encrypting & decrypting . NIT TRICHY",
    img: aes_2,
    links: "https://github.com/NarayananN-2004/ESP32_encrypt"
  },
  {
    id: 6,
    title: "AWS DASHBOARD FOR MONITORING USING ESP32 ",
    description: "This project is about capturing sensor readings using esp32 and displaying them on aws dashboard. NIT TRICHY",
    img: aws_,
    links: "https://github.com/NarayananN-2004/AWS_Sensor"
  }

];

const Projects = () => {
  return (
    <div id="main">
      <h1 id="header">My Projects</h1>
      <ul>

        {projects.map((project) => (
          <li key={project.id}>
            <div className="card" style={{ width: '18rem' }}>
              <img src={project.img} className="card-img-top" alt={project.title} />
              <div className="card-body">
                <h5 className="card-title">{project.title.toUpperCase()}</h5>
                <p className="card-text">{project.description.toLowerCase()}</p>
                <a href={project.links} className="btn btn-primary">Project Link</a>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Projects;