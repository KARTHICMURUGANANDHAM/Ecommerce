/*
  Placeholder Delhivery integration routes.
  The real Delhivery APIs require signing and credentials.
  This file demonstrates how you'd call Delhivery B2C endpoints using axios.
  Read the official docs and insert your keys in .env (DELHIVERY_API_KEY).
  We make an example route to "create a shipment" which demonstrates the request shape.
*/
const express = require('express');
const router = express.Router();
const axios = require('axios');

router.post('/create-shipment', async (req,res)=>{
  // Example: send order and address to Delhivery to create a shipment
  // Learn exact fields at: https://one.delhivery.com/developer-portal/documents/b2c/ (user provided)
  const payload = req.body;
  try{
    // NOTE: replace the URL and headers with the real Delhivery endpoint & authentication
    const resp = await axios.post('https://track.delhivery.com/api/v1/shipments', payload, {
      headers:{
        'Authorization': 'Token ' + (process.env.DELHIVERY_API_KEY || ''),
        'Content-Type': 'application/json'
      }
    });
    res.json({ok:true, data: resp.data});
  }catch(e){
    console.error('Delhivery error', e.message);
    res.status(500).json({ok:false, error: e.message});
  }
});

module.exports = router;
