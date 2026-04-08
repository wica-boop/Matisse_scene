import * as THREE from 'https://cdn.skypack.dev/three@0.133.0/build/three.module.js';
import { GLTFLoader } from 'https://cdn.skypack.dev/three@0.133.0/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'jsm/controls/OrbitControls.js';

// scene
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );


// renderer
const renderer = new THREE.WebGLRenderer();
renderer.setSize( window.innerWidth, window.innerHeight );
document.body.appendChild( renderer.domElement );

// Add lights to the scene
const ambientLight = new THREE.AmbientLight(0xB5D0EB);
ambientLight.intensity = 0.75
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff);
directionalLight.position.set(10, 10, 10).normalize();
directionalLight.intensity = .5
scene.add(directionalLight);

const pointLight = new THREE.PointLight( 0x026BEB);
pointLight.position.set(2, 5, 1); // Set the position of the light
pointLight.intensity = 1
pointLight.castShadow = true;
scene.add(pointLight);

// geometry


// GLTF object
const loader = new GLTFLoader();
loader.load( './Matisse1.glb', function ( gltf ) {

  scene.add( gltf.scene );

}, undefined, function ( error ) {

  console.error( error );

} );

const texLoader = new THREE.TextureLoader();
const matcap = texLoader.load("matcap.jpeg")


//OrbitControls
const controls = new OrbitControls(camera, renderer.domElement);

controls.enableDamping = true;


// camera
camera.position.z = 5;

function animate( time ) {

controls.update();

  renderer.render( scene, camera );
}
renderer.setAnimationLoop( animate );
