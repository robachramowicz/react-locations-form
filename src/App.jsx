import { useState, useEffect } from 'react'
import './App.css'
import { getLocations, getCities } from '../data'

function App() {
  const [locations, setLocations] = useState([])

  console.log(locations)

  useEffect(() => {
    async function fetchLocations() {
      try {
        let locationResults = await getLocations()

        let fetchCitiesArr = []
    
        for (let i = 0; i < locationResults.length; i++) {
          fetchCitiesArr.push(getCities(locationResults[i].id))
        }
    
        Promise.all(fetchCitiesArr).then((response) => {
          locationResults = locationResults.map((location, index) => {
            return {
              ...location,
              selected: false,
              cities: response[index].map(city => {
                return {
                  ...city,
                  selected: false
                }
              })
            }
          })

          setLocations(locationResults)
        }).catch(e => {
          console.log(e.message)
        })
      }
      catch (e) {
        console.log(e.message)
      }
    }

    fetchLocations()
    
  }, [])

  function handleLocationSelect(event, locationId) {
    let updatedLocations = locations.map(location => {
      return location.id !== locationId ? location : {
        ...location,
        selected: event.target.checked
      }
    })

    setLocations(updatedLocations)
  }

  function handleCitySelect(event, locationId, cityId) {
    console.log(event.target.checked)
  }

  return (
    <div>
      {locations?.length > 0 && locations.map(location => {
        return (
          <div key={location.id}>
            <input type="checkbox" onChange={(event) => handleLocationSelect(event, location.id)}/>
            <label>{location.name}</label>
            {location.cities.map(city => {
              return (
                <div key={city.id} style={{paddingLeft: '16px'}}>
                  <input type="checkbox" onChange={(event) => handleCitySelect(event, location.id, city.id)}/>
                  <label>{city.name}</label>
                </div>
              )
            })}
          </div>
        )
      })}
    </div>
  )
}

export default App
