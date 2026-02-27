import React from 'react'

export default function Demo3()
{
    //list with strings
    // const courses = ["OS", "DEVOPS", "AWS", "FSAD", "MSWD"]
    const courses = ["OS", "OS", "AWS", "FSAD", "MSWD"]
    const count = courses.length

  return (
    <div>
        <h1>No of Courses={count}</h1>
        <table border={2}>
            <tr>
                <th>Sl. No.</th>
                <th>Course</th>
            </tr>
        
        {
            //arrow function
            //value, index - v,i
            courses.map( (v, i) => (
                //Create one row for each course
                //key doesn’t increment. map() gives a new index (i) for each item, and that index is used as the key.
                <tr key={i}>
                    <td>{i+1}</td>
                    <td>{v}</td>
                </tr>
            ))
        }
        </table>
    </div>
  )
}
