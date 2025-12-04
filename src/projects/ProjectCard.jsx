import PropTypes from "prop-types";
import { Project } from "./Project";
import "./ProjectCard.css";

function ProjectCard({ project, onEdit }) {
  return (
    <div className="project-card">
      <img src={project.imageUrl} alt={project.name} />

      <div>
        <h3>{project.name}</h3>

        <p>{project.description.substring(0, 80)}...</p>

        <p className="budget">Budget: ${project.budget.toLocaleString()}</p>

        <button onClick={() => onEdit(project)}>Edit</button>
      </div>
    </div>
  );
}

ProjectCard.propTypes = {
  project: PropTypes.instanceOf(Project).isRequired,
  onEdit: PropTypes.func.isRequired,
};

export default ProjectCard;
