import {Component} from 'react'
import './index.css'

const countryAndCapitalsList = [
  {
    id: 'NEW_DELHI',
    capitalDisplayText: 'New Delhi',
    country: 'India',
  },
  {
    id: 'LONDON',
    capitalDisplayText: 'London',
    country: 'United Kingdom',
  },
  {
    id: 'PARIS',
    capitalDisplayText: 'Paris',
    country: 'France',
  },
  {
    id: 'KATHMANDU',
    capitalDisplayText: 'Kathmandu',
    country: 'Nepal',
  },
  {
    id: 'HELSINKI',
    capitalDisplayText: 'Helsinki',
    country: 'Finland',
  },
]

class Capitals extends Component {
  state = {activeId: countryAndCapitalsList[0].id}

  onCapitalChange = event => {
    this.setState({activeId: event.target.value})
  }

  render() {
    const {activeId} = this.state
    const selectCountry = countryAndCapitalsList.find(
      eachItem => eachItem.id === activeId,
    ).country

    return (
      <div className="main-container">
        <div className="content-container">
          <h1 className="heading">Countries And Capitals</h1>
          <div className="drop-down-with-message">
            <select
              className="drop-down-container"
              onChange={this.onCapitalChange}
              value={activeId}
            >
              {countryAndCapitalsList.map(eachItem => (
                <option
                  key={eachItem.id}
                  value={eachItem.id}
                  className="option"
                >
                  {eachItem.capitalDisplayText}
                </option>
              ))}
            </select>
            <p className="question">is capital of which country?</p>
          </div>
          <p className="country">{selectCountry}</p>
        </div>
      </div>
    )
  }
}

export default Capitals
