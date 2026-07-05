import {  useThree } from "@react-three/fiber";
import { OrbitControls,useAnimations,useGLTF, useTexture } from "@react-three/drei";
import React, { useEffect, useRef } from "react";
import { color, normalMap } from "three/tsl";
import * as THREE from 'three'


const Dog = () => {

const dog = useGLTF("/models/dog.drc.glb")

    useThree(({scene,gl,camera})=>{
        gl.toneMapping = THREE.ReinhardToneMapping
        gl.outputColorSpace = THREE.SRGBColorSpace
    })

    const {actions} = useAnimations(dog.animations,dog.scene)

    useEffect(()=>{
        actions["Take 001"].play()
    },[actions])

  const texture = useTexture({
    normalMap:"/dog_normals.jpg",
    sampleMatCap:"/mat-2.png"
  })

  texture.sampleMatCap.colorSpace = THREE.SRGBColorSpace

  texture.normalMap.flipY=false;
  dog.scene.traverse((child)=>{
    if(child.name.includes("DOG")){
        child.material = new THREE.MeshMatcapMaterial({
            normalMap:texture.normalMap,
            
            matcap:texture.sampleMatCap
        })
    }
  })


  return (
    <>
        <primitive object={dog.scene} 
        position={[2,-8.5,0]}
        scale={14}
        rotation={[0,Math.PI/4.5,0]}
        />
        <directionalLight position={[0,0,5]} intensity={5} color="white"/>
      <OrbitControls/>
    </>
  )
}

export default Dog
