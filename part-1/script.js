// gsap.from("#box",{
//     x:1000,
//     duration:4,
//     delay:1,
//     rotate:360,
//     backgroundColor:"blue",
//     borderRadius:"40%",
    
  
// }); 
// gsap.to("#box2",{
//      x:1000,
//      y:900,
//      duration:4,
//      delay:1
// ,})

// // gsap.from("#box",{
// //      x:1000,
// //     duration:4,
// //     delay:1,
// //     rotate:360,
// //     backgroundColor:"blue",
// //     borderRadius:"40%",
// //     scale:0.5,
  

// // }




// gsap.from("h1",{
//     // color:"red",
//     opacity:0,
//     y:30,
    
//     duration:2,
//     delay:1,
//    stagger:0.3
// })

// gsap.to("#box1",{
//     x:1000,
//     duration:1.5,
//     delay:1,
//     rotate:360,
   
// })


// gsap.to("#box2",{
//     x:1000,
//     duration:1.5,
//     delay:2.5,
//     rotate:360,
   
// })


// gsap.to("#box3",{
//     x:1000,
   
    
//     rotate:360,
//     duration:1.5,

//     delay:4,
//     backgroundColor:"blue",
//     borderRadius:"40%",

// })


//  gsap timeline 

// var tl = gsap.timeline()


// tl.to("#box1",{
//     x:1000,
//     duration:1.5,
//     delay:1,
//     rotate:360,
// })

// tl.to("#box2",{
//     x:1000,
//     duration:1.5,
    
//     rotate:360,
// })



 // time line for navigation bar

  var tl= gsap.timeline()

  tl.from("h2",{
      y:-20,
      opacity:0,
        duration:1,
        
  })
    tl.from("h4",{
      y:-20,
      opacity:0,
        duration:1,
         stagger:0.3
  })
  tl.from("#h1",{
    y:20,
    opacity:0,
    duration:0.5,
    scale:0.2,
  })