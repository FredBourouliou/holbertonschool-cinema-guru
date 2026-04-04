import "./components.css";

function Activity({ activity }) {
  return (
    <li className="activity-item">
      <p>
        {activity.user} {activity.method} {activity.title}
      </p>
    </li>
  );
}

export default Activity;
