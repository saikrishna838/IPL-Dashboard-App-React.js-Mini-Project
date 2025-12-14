
import {Component} from 'react'
import Loader from 'react-loader-spinner'
import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'
import './index.css'

class TeamMatches extends Component {
  state = {
    isLoading: true,
    teamBannerUrl: '',
    latestMatch: {},
    recentMatches: [],
  }

  componentDidMount() {
    this.fetchTeamMatches()
  }

  fetchTeamMatches = async () => {
    const {match} = this.props
    const teamId = match.params.id
    const res = await fetch(`https://apis.ccbp.in/ipl/${teamId}`)
    const data = await res.json()
    const lm = data.latest_match_details
    const formattedRecent = data.recent_matches.map(m => ({
      id: m.id,
      competingTeam: m.competing_team,
      competingTeamLogo: m.competing_team_logo,
      result: m.result,
      matchStatus: m.match_status,
    }))
    this.setState({
      isLoading: false,
      teamBannerUrl: data.team_banner_url,
      latestMatch: lm,
      recentMatches: formattedRecent,
    })
  }

  render() {
    const {isLoading, teamBannerUrl, latestMatch, recentMatches} = this.state
    return (
      <div className="team-matches-container">
        {isLoading ? (
          <div data-testid="loader">
            <Loader type="Oval" color="#ffffff" height={50} width={50} />
          </div>
        ) : (
          <>
            <img
              src={teamBannerUrl}
              alt="team banner"
              className="team-banner"
            />
            <LatestMatch match={latestMatch} />
            <ul className="recent-matches">
              {recentMatches.map(match => (
                <MatchCard key={match.id} match={match} />
              ))}
            </ul>
          </>
        )}
      </div>
    )
  }
}

export default TeamMatches
