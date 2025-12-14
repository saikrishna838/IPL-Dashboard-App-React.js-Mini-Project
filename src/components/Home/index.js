// Write your code here
import {Component} from 'react'
import Loader from 'react-loader-spinner'
import {Link} from 'react-router-dom'
import TeamCard from '../TeamCard'
import './index.css'

class Home extends Component {
  state = {isLoading: true, teamsList: []}

  componentDidMount() {
    this.fetchTeams()
  }

  fetchTeams = async () => {
    const res = await fetch('https://apis.ccbp.in/ipl')
    const data = await res.json()
    const formatted = data.teams.map(team => ({
      id: team.id,
      name: team.name,
      teamImageUrl: team.team_image_url,
    }))
    this.setState({teamsList: formatted, isLoading: false})
  }

  render() {
    const {isLoading, teamsList} = this.state
    return (
      <div className="home-container">
        <h1>IPL Dashboard</h1>
        <img
          src="https://assets.ccbp.in/frontend/react-js/ipl-logo-img.png"
          alt="ipl-logo"
        />
        {isLoading ? (
          <div data-testid="loader">
            <Loader type="Oval" color="#ffffff" height={50} width={50} />
          </div>
        ) : (
          <ul className="teams-list">
            {teamsList.map(team => (
              <Link to={`/team-matches/${team.id}`} key={team.id}>
                <TeamCard team={team} />
              </Link>
            ))}
          </ul>
        )}
      </div>
    )
  }
}

export default Home
