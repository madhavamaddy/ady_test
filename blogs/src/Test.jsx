
import React from 'react'

function Test() {
    const Name = "JavaScript Blog 123"
    let arr_data = [45,66,77,86,6]
    let even = []

    for(var i =0;i<arr_data.length;i++){
        if(arr_data[i] % 2 ==0){

            even.push(arr_data[i] + ',')

        }
    }
  return (
    <div>{Name} {even} </div>
  )
}

export default Test