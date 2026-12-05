
import React from 'react'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js'

import { Doughnut } from 'react-chartjs-2'

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
)

function PostStatusChart({ draftPosts, publishedPosts }) {

  const data = {
    labels: ['Draft', 'Published'],

    datasets: [
      {
        data: [draftPosts, publishedPosts],
        backgroundColor: ['#F59E0B', '#10B981'],
        borderWidth: 0
      }
    ]
  }

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom'
      }
    }
  }

  return (
    <div className="status-chart">
      <h2>Post Status Analytics</h2>
      <Doughnut data={data} options={options} />
    </div>
  )
}

export default PostStatusChart
