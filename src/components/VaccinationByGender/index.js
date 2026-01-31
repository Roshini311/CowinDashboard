// Write your code here
import {PieChart, Pie, Legend, Tooltip} from 'recharts'

import './index.css'

const VaccinationByGender = props => {
  const {data} = props

  return (
    <div className="gender-container">
      <h1 className="chart-heading">Vaccination by Gender</h1>
      <PieChart width={500} height={300}>
        <Pie
          data={data}
          dataKey="count"
          nameKey="gender"
          cx="50%"
          cy="50%"
          outerRadius={100}
          fill="#8884d8"
        />
        <Legend />
        <Tooltip />
      </PieChart>
    </div>
  )
}

export default VaccinationByGender
