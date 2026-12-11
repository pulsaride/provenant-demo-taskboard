package com.divudi.adapters.out.legacy.core.data.membership;

import com.divudi.core.entity.Institution;
import java.util.ArrayList;
import java.util.List;

public class IpaMemberShipCreditInstitution {

    Institution institution;

    List<IpaMemberShip> ipaMemberShips;

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public List<IpaMemberShip> getIpaMemberShips() {
        if (ipaMemberShips == null) {
            ipaMemberShips = new ArrayList<>();
        }
        return ipaMemberShips;
    }

    public void setIpaMemberShips(List<IpaMemberShip> ipaMemberShips) {
        this.ipaMemberShips = ipaMemberShips;
    }
}
