import React ,{ useState, useEffect, useContext} from 'react';
import { Bar } from 'react-chartjs-2';
import { useNavigate,useLocation} from 'react-router-dom';
import quizContext from '../context/quizzes/quizContext'
//import { useLocation } from 'react-router-dom';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import ChartDataLabels from "chartjs-plugin-datalabels";
// Register the necessary Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ChartDataLabels
);


const BarChartComponent = ({refresh}) => {
  // Define your chart data
  const context=useContext(quizContext);
  const {quizzes2,getQuizzesbyId}=context;
  const [chartData, setChartData] = useState([]);
  const [validCharts, setValidCharts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  //const [updatedItems,setUpdatedItems]=useState([]);
  const data = {
    labels: ['January', 'February', 'March', 'April', 'May', 'June'],
    datasets: [
      {
        label: 'Sales',
        data: [65, 59, 80, 81, 56, 70],
        backgroundColor: 'rgba(75, 192, 192, 0.6)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 1,
      },
      {
        label: 'Dataset 2',
        data: [28, 48, 40, 19, 86,56],
        backgroundColor: 'rgba(153, 102, 255, 0.6)',
        borderColor: 'rgba(153, 102, 255, 1)',
        borderWidth: 1,
      },
    ],
  };
  const loadData = async () => {
      try{
      await getQuizzesbyId();
      
      
      const labels=[];
      // quizzes.map((cat,i) => {
      //   labels.push(cat.type+'('+cat.user_class+')');
      //   //cat.type+'('+cat.user_class+')'
      // });
      //const quiz_id = await quizzes.map(cat => cat._id);
      
      const groupedlabels = Object.values(
      quizzes2.reduce((acc, item) => {
          if (!acc[item.type]) {
            acc[item.type] = [];
          }
          acc[item.type].push(item);
          return acc;
        }, {})
      );
      //const labels = await quizzes.map(cat => cat.type+'('+cat.user_class+')');
     
      groupedlabels.map(async (item)=>{
        let passedarr=[];
      let failedarr=[]; 
      let updatedItems=item;
      //console.log(labels);
      const iteratequizzes=async()=>{
        for (const element of item) {
        //quiz_id.forEach(async(element, index) => {
        let passed=0;
      let failed=0;
        console.log(element);
        const getQuestionAnswers=async()=>{

        const response=await fetch(`http://localhost:5000/api/results/getquestion-answersbyquizid/${element._id}`,{
            method:'GET',
            headers:{
                'Content-Type':'application/json',
                'auth-token':localStorage.getItem('token')
            },
          })
          console.log(response);
          const json=await response.json()
          console.log(json);
         // console.log(json);
          json.forEach((ele, idx) => {
            if(ele.correctCount >= ele.incorrectCount)
            {
              passed=passed+1;
            }
            else{
              failed=failed+1;
              console.log('abc')
            }
          })
        }
        await getQuestionAnswers();
        if(passed==0 && failed==0)
        {
          item=item.filter(item => item._id !== element._id);
          updatedItems =item.filter(item => item._id !== element._id);
        }
        else
        {
          passedarr.push(passed);
          console.log(passed)
          failedarr.push(failed);
          console.log(failed)
        }
        
       // console.log(`Element at index ${index}: ${element}`);
        };
      }
      await iteratequizzes();
     // const values = categories.map(cat => cat.quizCount); // Or any metric you need
     console.log(passedarr)
     console.log(failedarr)
     console.log(updatedItems)
       const chartArray =[{
        
        labels:updatedItems.map(cat => cat.type+'('+cat.user_class+')'),
        datasets: [
          {
            label: 'Passed',
            data: passedarr,
            backgroundColor: 'rgba(75, 192, 192, 0.6)',
            borderColor: 'rgba(75, 192, 192, 1)',
            borderWidth: 1,
          },
          {
            label: 'Failed',
            data: failedarr,
            backgroundColor: 'rgba(153, 102, 255, 0.6)',
            borderColor: 'rgba(153, 102, 255, 1)',
            borderWidth: 1,
          },
        ],
      
      }]
      const visibleCharts = chartArray.filter(chart =>
          chart.datasets.some(ds => ds.data.some(value => value !== 0))
        );
        console.log(visibleCharts)
        if(visibleCharts.length!=0)
        {
          setChartData(prevchartData => [...prevchartData, visibleCharts]);
        }
        // setChartData(prevchartData => [...prevchartData, chartArray]);
      //setChartData.push(chartArray);
     })

    }
     catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    
    

    loadData();
  
  //setValidCharts(visibleCharts);
  },[refresh]);
// useEffect(() => {
//   sessionStorage.setItem("reloaded", "false");
//   if (!sessionStorage.getItem("reloaded")) {
//     sessionStorage.setItem("reloaded", "true");
//     window.location.reload();
//   }
//       },[quizzes]);
  // Define your chart options (optional, for customization)
const commonOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { position: "top" },
    datalabels: {
      // Hide label when the value is zero (works for multiple datasets)
      display: (context) => {
        // context.dataset.data[context.dataIndex] is the raw value
        const val = Number(context.dataset.data[context.dataIndex]);
        return val !== 0 && !isNaN(val);
      },
      formatter: (value) => {
        // Also make sure if somehow display ran, zeros won't show text
        return Number(value) === 0 ? "" : value;
      },
      anchor: "end",
      align: "end",
      clamp: true,
      font: { weight: "600", size: 11 },
    },
  },
  scales: {
    x: { stacked: false },
    y: { beginAtZero: true },
  },
};

  return (
    <div style={{ width: '70%', margin: 'auto' }}>
      <h2>Bar Chart Example</h2>
      {chartData.length === 0 && <p>No charts with data available.</p>}
      {chartData.map((chart, index) => (
        chart.map((cha)=>(
          <div key={index} style={{ marginBottom: "30px" }}>
          <Bar
            data={cha}
          />
        </div>
        )
      )
      ))}
      
      
    </div>
  );
};

export default BarChartComponent;
