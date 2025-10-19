import React,{useState,useEffect, use} from 'react'
import {API_URL} from '../api'
import { Link } from 'react-router-dom';

const FirmCollections = () => {
    const [firmData,setFirmData] = useState([]);
    const [selectedRegion,setselectedRegion] = useState('All');
    const [activeCategory,setactiveCategory] = useState('all')

    const firmDataHandler = async()=>{

        try {
            const response = await fetch(`${API_URL}/vendor/all-vendors`)
            const newFirmData = await response.json()
            setFirmData(newFirmData.vendors)
           

        } catch (error) {
            alert("failed to fetch firm data");
            
        }
    }
    useEffect(()=>{
        firmDataHandler()
    },[])

    const filterHandler = (region,category) =>{
      setselectedRegion(region);
      setactiveCategory(category);
    }
  return (
   <>
   <h3>Restaurants with online food delivery in Vizag</h3>
   <div className="filterButtons">
    <button onClick = {()=>filterHandler("All",'all')} className = {activeCategory === 'all' ? 'activeButton':""}>All</button>
    <button onClick = {()=>filterHandler("south-indian",'south-indian')}className = {activeCategory === 'south-indian' ? 'activeButton':""}>South-Indian</button>
    <button onClick = {()=>filterHandler("north-indian",'north-indian')}className = {activeCategory === 'north-indian' ? 'activeButton':""}>North-Indian</button>
    <button onClick = {()=>filterHandler("chinese",'chinese')}className = {activeCategory === 'chinese' ? 'activeButton':""}>Chinese</button>
    <button onClick = {()=>filterHandler("bakery",'bakery')}className = {activeCategory === 'bakery' ? 'activeButton':""}>Bakery</button>
   </div>
   <section className="firmSection">
   {firmData.map((apple)=>{
    return apple.firm.map((item)=>{
        if(selectedRegion === 'All' || item.region.includes(selectedRegion.toLocaleLowerCase())){
               
            return (  
                
               <Link to = {`/products/${item._id}/${item.firmName}`} className = "link">
                <div className = "firmGroupBox">
                <div className = 'firmGroup'>
                    <img src = {`${API_URL}/uploads/${item.image}`} alt = "firmImage" />
                    <div className="firmOffer">
                        {item.offer}
                    </div>
                </div>
                <div className= 'firmDetails'>
                   
                     <strong>{item.firmName}</strong> 
                     <div className = "firmArea"> {item.region.join(', ')}</div>
                     <div className = "firmArea">{item.area}</div>
                  
                 
                   
                </div>
                </div>
               </Link>
                
            );
       

        }
    })
   
    return null;
       
   })}
   </section>
   </>
    
  )
}

export default FirmCollections
