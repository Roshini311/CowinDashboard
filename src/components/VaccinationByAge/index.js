// Write your code here
import {PieChart, Pie, Legend, Tooltip} from 'recharts'

import './index.css'

const VaccinationByAge = props => {
  const {data} = props

  return (
    <div className="age-container">
      <h1 className="chart-heading">Vaccination by Age</h1>
      <PieChart width={500} height={300}>
        <Pie
          data={data}
          dataKey="count"
          nameKey="age"
          cx="50%"
          cy="50%"
          outerRadius={100}
          fill="#82ca9d"
        />
        <Legend />
        <Tooltip />
      </PieChart>
    </div>
  )
}

export default VaccinationByAge
