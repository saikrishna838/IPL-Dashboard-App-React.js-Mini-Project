// Write your code here
import './index.css'

const LatestMatch = ({match}) => {
  const {
    competing_team,
    competing_team_logo,
    date,
    venue,
    result,
    first_innings,
    second_innings,
    man_of_the_match,
    umpires,
  } = match

  return (
    <div className="latest-match-container">
      <h2>Latest Match</h2>
      <p>{umpires}</p>
      <p>{competing_team}</p>
      <p>{date}</p>
      <p>{venue}</p>
      <p>{result}</p>
      <img src={competing_team_logo} alt={`latest match ${competing_team}`} />
      <p>{first_innings}</p>
      <p>{second_innings}</p>
      <p>{man_of_the_match}</p>
    </div>
  )
}

export default LatestMatch
