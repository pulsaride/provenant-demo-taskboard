package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.channel.PastBookingController;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPastBookingControllerEndpoints {

    private final ObjectProvider<PastBookingController> pastBookingControllerProvider;

    public RhPastBookingControllerEndpoints(ObjectProvider<PastBookingController> pastBookingControllerProvider) {
        this.pastBookingControllerProvider = pastBookingControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.channel.PastBookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pastBookingController/date")
    public ResponseEntity<Date> apiPastbookingcontrollerDate() {
        PastBookingController bean = pastBookingControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDate());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.PastBookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pastBookingController/navigateToPastChannelBookingFromMenu")
    public ResponseEntity<Void> apiPastbookingcontrollerNavigatetopastchannelbookingfrommenu() {
        PastBookingController bean = pastBookingControllerProvider.getObject();
        bean.navigateToPastChannelBookingFromMenu();
        return ResponseEntity.noContent().build();
    }
}
