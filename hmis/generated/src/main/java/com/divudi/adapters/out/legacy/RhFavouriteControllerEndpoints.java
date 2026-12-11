package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.clinical.FavouriteController;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhFavouriteControllerEndpoints {

    private final ObjectProvider<FavouriteController> favouriteControllerProvider;

    public RhFavouriteControllerEndpoints(ObjectProvider<FavouriteController> favouriteControllerProvider) {
        this.favouriteControllerProvider = favouriteControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.FavouriteController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/favouriteController/selectedMedicineTypesText")
    public ResponseEntity<String> apiFavouritecontrollerSelectedmedicinetypestext() {
        FavouriteController bean = favouriteControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSelectedMedicineTypesText());
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.FavouriteController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/favouriteController/completeMedicineWithTypeFilter")
    public ResponseEntity<List<Map<String, String>>> apiFavouritecontrollerCompletemedicinewithtypefilter(@RequestParam(name = "query", required = false) String query) {
        FavouriteController bean = favouriteControllerProvider.getObject();
        var optionSource = bean.completeMedicineWithTypeFilter(query);
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", ItemEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.FavouriteController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/favouriteController/includeVtm")
    public ResponseEntity<Boolean> apiFavouritecontrollerIncludevtm() {
        FavouriteController bean = favouriteControllerProvider.getObject();
        return ResponseEntity.ok(bean.isIncludeVtm());
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.FavouriteController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/favouriteController/fromMonths")
    public ResponseEntity<Integer> apiFavouritecontrollerFrommonths() {
        FavouriteController bean = favouriteControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromMonths());
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.FavouriteController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/favouriteController/toDaysComponent")
    public ResponseEntity<Integer> apiFavouritecontrollerTodayscomponent() {
        FavouriteController bean = favouriteControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDaysComponent());
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.FavouriteController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/favouriteController/navigateToFavoriteMedicineByAge")
    public ResponseEntity<Void> apiFavouritecontrollerNavigatetofavoritemedicinebyage() {
        FavouriteController bean = favouriteControllerProvider.getObject();
        bean.navigateToFavoriteMedicineByAge();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.FavouriteController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/favouriteController/includeVmp")
    public ResponseEntity<Boolean> apiFavouritecontrollerIncludevmp() {
        FavouriteController bean = favouriteControllerProvider.getObject();
        return ResponseEntity.ok(bean.isIncludeVmp());
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.FavouriteController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/favouriteController/includeAmp")
    public ResponseEntity<Boolean> apiFavouritecontrollerIncludeamp() {
        FavouriteController bean = favouriteControllerProvider.getObject();
        return ResponseEntity.ok(bean.isIncludeAmp());
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.FavouriteController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/favouriteController/toYears")
    public ResponseEntity<Integer> apiFavouritecontrollerToyears() {
        FavouriteController bean = favouriteControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToYears());
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.FavouriteController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/favouriteController/includeAtm")
    public ResponseEntity<Boolean> apiFavouritecontrollerIncludeatm() {
        FavouriteController bean = favouriteControllerProvider.getObject();
        return ResponseEntity.ok(bean.isIncludeAtm());
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.FavouriteController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/favouriteController/fromYears")
    public ResponseEntity<Integer> apiFavouritecontrollerFromyears() {
        FavouriteController bean = favouriteControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromYears());
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.FavouriteController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/favouriteController/navigateToFavoriteMedicineByWeight")
    public ResponseEntity<Void> apiFavouritecontrollerNavigatetofavoritemedicinebyweight() {
        FavouriteController bean = favouriteControllerProvider.getObject();
        bean.navigateToFavoriteMedicineByWeight();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.FavouriteController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/favouriteController/toAddFavDig")
    public ResponseEntity<Void> apiFavouritecontrollerToaddfavdig() {
        FavouriteController bean = favouriteControllerProvider.getObject();
        bean.toAddFavDig();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.FavouriteController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/favouriteController/toMonths")
    public ResponseEntity<Integer> apiFavouritecontrollerTomonths() {
        FavouriteController bean = favouriteControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToMonths());
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.FavouriteController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/favouriteController/fromDaysComponent")
    public ResponseEntity<Integer> apiFavouritecontrollerFromdayscomponent() {
        FavouriteController bean = favouriteControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDaysComponent());
    }
}
