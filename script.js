gsap.registerPlugin(ScrollTrigger)

/* Smooth scrolling */

const lenis = new Lenis()

function raf(time) {
lenis.raf(time)
requestAnimationFrame(raf)
}

requestAnimationFrame(raf)

/* Hero animation */

gsap.from(".headline",{
opacity:0,
y:80,
duration:1.5
})

/* Three.js background */

const scene = new THREE.Scene()

const camera = new THREE.PerspectiveCamera(
75,
window.innerWidth/window.innerHeight,
0.1,
1000
)

const renderer = new THREE.WebGLRenderer({
canvas:document.querySelector("#bg")
})

renderer.setSize(window.innerWidth,window.innerHeight)

camera.position.z=30

const geometry = new THREE.IcosahedronGeometry(10,1)

const material = new THREE.MeshStandardMaterial({
color:0xff00cc,
wireframe:true
})

const mesh = new THREE.Mesh(geometry,material)

scene.add(mesh)

const light = new THREE.PointLight(0xffffff)

light.position.set(10,10,10)

scene.add(light)

function animate(){

requestAnimationFrame(animate)

mesh.rotation.x+=0.01
mesh.rotation.y+=0.01

renderer.render(scene,camera)

}

animate()

/* Beat generator */

function playBeat(){

const synth = new Tone.MembraneSynth().toDestination()

Tone.Transport.scheduleRepeat(time=>{
synth.triggerAttackRelease("C2","8n",time)
},"4n")

Tone.Transport.start()

}

/* Visualizer */

const visualizer = document.getElementById("visualizer")

for(let i=0;i<60;i++){

const bar=document.createElement("div")

bar.classList.add("bar")

bar.style.height=Math.random()*150+"px"

visualizer.appendChild(bar)

}