<template>
<div style="display:flex;justify-content:center;align-items:center;height:100vh;background:#f3f3f3;">

  <div style="background:white;padding:20px;border-radius:10px;width:350px;box-shadow:0 0 10px rgba(0,0,0,0.1)">

    <h2 style="text-align:center">Mood AI Companion</h2>

    <textarea v-model="mood" placeholder="How are you feeling today?" style="width:100%;height:80px"></textarea>

    <button @click="sendMood" style="margin-top:10px;width:100%">
      {{ loading ? "Loading..." : "Get Response" }}
    </button>

    <div v-if="response" style="margin-top:15px;background:#e3f2fd;padding:10px;border-radius:5px">
      {{ response }}
    </div>

  </div>

</div>
</template>

<script>
import axios from "axios"

export default {

data(){
  return{
    mood:"",
    response:"",
    loading:false
  }
},

methods:{

async sendMood(){

  this.loading=true

  const res = await axios.post("http://localhost:5000/api/mood",{
    mood:this.mood
  })

  this.response=res.data.response

  this.loading=false

}

}

}
</script>