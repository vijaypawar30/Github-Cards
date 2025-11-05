import React, { useState,useRef, useEffect } from 'react'
import Cards from './Cards'
import TestData from './TestData.json'

function CardList(){
  let inp = useRef()

  let [pageno, setpageno] = useState(0);
  let pagesize = 5;

  let [data, setdata] = useState(TestData.slice(0, pagesize));
  
  useEffect(()=>{                                       //useEffeect: Fetch function sends the request to server continuosly that's why useEffect is used to stop sending requests continuously.

    fetch("https://api.github.com/users").then((res)=>{

    res.json().then((response)=>{

      console.log(response);
      // setdata(response);
    }).catch((err)=>{
      console.log(err);
    })

  }).catch((error)=>{
    console.log(error);
  })
  },[])


  console.log(inp);

  function handleclick(){
    let name = inp.current.value;

    let filterdata = TestData.filter((profile)=>{
      return profile.login.includes(name)
    })

    console.log(filterdata);
    setdata(filterdata)
    
  }

  function next(){
    let num = pageno + 1;

    if(num <(TestData.length/pagesize)){

      let start = num*pagesize;
      let end = start+pagesize;

      setdata(TestData.slice(start, end));
      setpageno(num);
    }
  }

  function prev(){
    let num = pageno - 1;

    if(num >= 0){

      let start = num*pagesize;
      let end = start+pagesize;

      setdata(TestData.slice(start,end));
      setpageno(num);
    }
  }

    let profile = data[0];
  return (
    <div>
        <h1>Card List</h1>

        <button onClick={prev}>Prev</button>
        <button onClick={next}>Next</button>

        <input type="text" ref={inp} />
        <button onClick={handleclick}>Search</button>
        {/* <Cards profile = {data[0]}/>

        <Cards profile = {data[1]}/> */}

        {/* {
          data.map((profile)=>{
            return (
              <Cards profile = {profile}/>
            )
          })
        } */}

        {
          data.map((profile)=>{
            return(
              <Cards profile = {profile} key={profile.id}/>  //Key is the Unique Identification we must give incase of displaying more cards.
            )
          })
        }
    </div>
  )
}

export default CardList