package com.dsa.Dsa_backend.service;

import com.dsa.Dsa_backend.model.Device;
import org.springframework.stereotype.Service;

import java.util.LinkedList;
import java.util.List;

@Service
public class SmartHomeService {

    private LinkedList<Device> devices = new LinkedList<>();

    public SmartHomeService(){

        devices.add(new Device(1,"Living Room Light","light","Living Room","active"));
        devices.add(new Device(2,"Kitchen AC","ac","Kitchen","active"));
        devices.add(new Device(3,"Bedroom Fan","fan","Bedroom","inactive"));
        devices.add(new Device(4,"Entrance Camera","camera","Entrance","active"));

    }

    public List<Device> getAllDevices(){

        heapSort(devices);

        return devices;

    }

    public void addDevice(Device device){

        device.setId(devices.size()+1);

        device.setStatus("active");

        devices.add(device);

    }

    public List<Device> filterDevices(String room,String status){

        List<Device> filtered=new LinkedList<>();

        for(Device d:devices){

            if((room==null || d.getRoom().equalsIgnoreCase(room)) &&
               (status==null || d.getStatus().equalsIgnoreCase(status))){

                filtered.add(d);

            }
        }

        heapSort(filtered);

        return filtered;
    }

    /* HEAP SORT */

    private void heapSort(List<Device> list){

        int n=list.size();

        for(int i=n/2-1;i>=0;i--){

            heapify(list,n,i);

        }

        for(int i=n-1;i>0;i--){

            Device temp=list.get(0);

            list.set(0,list.get(i));

            list.set(i,temp);

            heapify(list,i,0);

        }

    }

    private void heapify(List<Device> list,int n,int i){

        int largest=i;

        int left=2*i+1;

        int right=2*i+2;

        if(left<n && list.get(left).getName()
                .compareToIgnoreCase(list.get(largest).getName())>0)

            largest=left;

        if(right<n && list.get(right).getName()
                .compareToIgnoreCase(list.get(largest).getName())>0)

            largest=right;

        if(largest!=i){

            Device swap=list.get(i);

            list.set(i,list.get(largest));

            list.set(largest,swap);

            heapify(list,n,largest);

        }

    }

}