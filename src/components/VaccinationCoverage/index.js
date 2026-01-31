// Write your code here
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Legend,
  Tooltip,
} from 'recharts'

import './index.css'

const VaccinationCoverage = props => {
  const {data} = props

  return (
    <div className="vaccination-coverage-container">
      <h1 className="chart-heading">Vaccination Coverage</h1>
      <BarChart width={1000} height={300} data={data}>
        <XAxis dataKey="vaccineDate" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="dose1" fill="#5a8dee" />
        <Bar dataKey="dose2" fill="#f54394" />
      </BarChart>
    </div>
  )
}

export default VaccinationCoverage
