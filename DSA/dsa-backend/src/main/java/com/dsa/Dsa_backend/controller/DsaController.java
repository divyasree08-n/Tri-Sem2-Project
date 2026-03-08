package com.dsa.Dsa_backend.controller;

import com.dsa.Dsa_backend.model.Device;
import com.dsa.Dsa_backend.service.SmartHomeService;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin
@RequestMapping("/api")
public class DsaController {

    private final SmartHomeService service;

    public DsaController(SmartHomeService service){

        this.service=service;

    }

    @GetMapping("/devices")

    public List<Device> getDevices(){

        return service.getAllDevices();

    }

    @PostMapping("/devices/add")

    public void addDevice(@RequestBody Device device){

        service.addDevice(device);

    }

    @GetMapping("/devices/filter")

    public List<Device> filterDevices(

            @RequestParam(required=false) String room,

            @RequestParam(required=false) String status){

        return service.filterDevices(room,status);

    }

}