import React, { useState } from 'react'
import empdata from './data.json'

export default function Demo4()
{
    //list with objects
    //Initial data from JSON file - empdata
    const [data, setData] = useState(empdata)

  return (
    <div>
        <table border={1}>
            <tr>
                <td>ID</td>
                <td>NAME</td>
                <td>SALARY</td>
            </tr>
            {
                //instead of v , save data in emp
                //React goes through each employee one by one
                data.map( (emp, i) => (
                    //Each employee has a unique id
                    //React uses it to identify rows
                    //This is better than using index(i)
                    <tr key={emp.id}>
                        <td>{emp.id}</td>
                        <td>{emp.name}</td>
                        <td>{emp.salary}</td>
                    </tr>
                ))
            }

        </table>
    </div>
  )
}
