import './index.css'

const TeamCard = ({team}) => {
  const {id, name, teamImageUrl} = team
  return (
    <li className="team-card">
      <img src={teamImageUrl} alt={name} />
      <p>{name}</p>
    </li>
  )
}

export default TeamCard
