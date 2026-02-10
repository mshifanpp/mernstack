import React from 'react'

const StateBasics = () => {
    var[name, setName] = useState("John");
    const handleChange = (e) => {
        console.log(e.target.value);
        setName(e.target.value);
    }
  return (
    <div>
        <h1>welcome{name}</h1>
        <TextField label="Enter your name" variant="outlined" onChange={handleChange} />    
    </div>
  )
}

export default StateBasics