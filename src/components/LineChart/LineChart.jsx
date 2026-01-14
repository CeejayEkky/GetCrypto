import { useEffect, useState } from 'react'
import './LineChart.css'
import Chart from 'react-google-charts'

const LineChart = ({hisData}) => {

    const [data, setData] = useState([["Date", "Prices"]])

    useEffect(() => {

        let dataCopy = [["Date", "Prices"]];
        if(hisData.prices){
            hisData.prices.map((it) => {
                dataCopy.push([`${new Date(it[0]).toLocaleDateString().slice(0, -5)}`, it[1]])
            })
            setData(dataCopy);
        }

    }, [hisData])

  return (
    <Chart 
        chartType='LineChart'
        data={data}
        height="100%"
        legendToggle
    />
  )
}

export default LineChart