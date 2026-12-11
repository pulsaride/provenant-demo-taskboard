package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.channel.BookingPastController;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhBookingPastControllerEndpoints {

    private final ObjectProvider<BookingPastController> bookingPastControllerProvider;

    public RhBookingPastControllerEndpoints(ObjectProvider<BookingPastController> bookingPastControllerProvider) {
        this.bookingPastControllerProvider = bookingPastControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingPastController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookingPastController/agentTotalR")
    public ResponseEntity<Double> apiBookingpastcontrollerAgenttotalr() {
        BookingPastController bean = bookingPastControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAgentTotalR());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingPastController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookingPastController/doctorTotalR")
    public ResponseEntity<Double> apiBookingpastcontrollerDoctortotalr() {
        BookingPastController bean = bookingPastControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDoctorTotalR());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingPastController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookingPastController/hospitalTotal")
    public ResponseEntity<Double> apiBookingpastcontrollerHospitaltotal() {
        BookingPastController bean = bookingPastControllerProvider.getObject();
        return ResponseEntity.ok(bean.getHospitalTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingPastController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookingPastController/serialNo")
    public ResponseEntity<Integer> apiBookingpastcontrollerSerialno() {
        BookingPastController bean = bookingPastControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSerialNo());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingPastController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookingPastController/doctorTotal")
    public ResponseEntity<Double> apiBookingpastcontrollerDoctortotal() {
        BookingPastController bean = bookingPastControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDoctorTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingPastController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookingPastController/agentTotal")
    public ResponseEntity<Double> apiBookingpastcontrollerAgenttotal() {
        BookingPastController bean = bookingPastControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAgentTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingPastController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookingPastController/hospitalTotalR")
    public ResponseEntity<Double> apiBookingpastcontrollerHospitaltotalr() {
        BookingPastController bean = bookingPastControllerProvider.getObject();
        return ResponseEntity.ok(bean.getHospitalTotalR());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingPastController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookingPastController/date")
    public ResponseEntity<Date> apiBookingpastcontrollerDate() {
        BookingPastController bean = bookingPastControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDate());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingPastController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookingPastController/taxTotalR")
    public ResponseEntity<Double> apiBookingpastcontrollerTaxtotalr() {
        BookingPastController bean = bookingPastControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTaxTotalR());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingPastController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookingPastController/taxTotal")
    public ResponseEntity<Double> apiBookingpastcontrollerTaxtotal() {
        BookingPastController bean = bookingPastControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTaxTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingPastController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookingPastController/selectTextConsultant")
    public ResponseEntity<String> apiBookingpastcontrollerSelecttextconsultant() {
        BookingPastController bean = bookingPastControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSelectTextConsultant());
    }
}
