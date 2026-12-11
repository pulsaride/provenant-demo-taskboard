package com.divudi.domain.core.data;

public enum BillNumberSuffix {
    RF,
    CAN,
    PROPAY,
    PROCAN,
    CHNPROPAY,
    GRN,
    GRNCAN,
    GRNRET,
    PHDIRRET,
    GRNRETCAN,
    PO,
    POCAN,
    POR,
    PORCAN,
    PHCAN,
    PHPUR,
    PURRET,
    PURCAN,
    PHTI,
    PHTICAN,
    PHTR,
    PHTRCAN,
    PHTRQ,
    PHSAL,
    SALE,
    SALCAN,
    PRECAN,
    BHTISSUE,
    BHTISSUECAN,
    PHISSUE,
    PHISSUEREQ,
    PHISSCAN,
    PHISSRET,
    PHACCPAYCAN,
    STISSUE,
    STTISSUECAN,
    PHRET,
    RETCAN,
    MJADJ,
    ADJ,
    INWPAY,
    INWPFP,
    INWFINAL,
    INWFINALORG,
    INWINTRIM,
    INWFINALCCPAY,
    INWCCPAYCAN,
    INWPRO,
    INWSER,
    INWREF,
    INWREFCAN,
    INWCAN,
    AGNPAY,
    AGNCAN,
    AGNCN,
    AGNCNCAN,
    AGNDN,
    AGNDNCAN,
    PD,
    PDC,
    PDR,
    PDU,
    CCPAY,
    CCCAN,
    CCCN,
    CCCNCAN,
    CCDN,
    CCDNCAN,
    CRDPAY,
    CRDCAN,
    PTYPAY,
    PTYCAN,
    NONE,
    DRADJ,
    PACK,
    SURG,
    TIME,
    CSIN,
    CSINCAN,
    CSOUT,
    CSOUTCAN,
    DI,
    DIC,
    ISS,
    ISSCAN,
    STTRQ,
    STTI,
    STTR,
    I,
    E,
    ICAN,
    ECAN,
    ;

    public String getSuffix() {
        if (this == BillNumberSuffix.NONE) {
            return "";
        } else {
            String suffix = this.toString();
            switch (this) {
                case ADJ:break;
                case AGNCAN:break;
                case AGNCN:break;
                case AGNCNCAN:break;
                case AGNDN:break;
                case AGNDNCAN:break;
                case AGNPAY:break;
                case CAN:
                    suffix = "C";
                    break;
                case CCCAN:
                    suffix = "CC";
                    break;
                case CCCN:break;
                case CCCNCAN:break;
                case CCDN:break;
                case CCDNCAN:break;
                case CCPAY:
                    suffix = "CP";
                    break;
                case CHNPROPAY:break;
                case CRDCAN:break;
                case CRDPAY:break;
                case CSIN:break;
                case CSINCAN:break;
                case CSOUT:break;
                case CSOUTCAN:break;
                case DI:break;
                case DIC:break;
                case DRADJ:break;
                case E:break;
                case ECAN:break;
                case GRN:suffix = "G";
                    break;
                case GRNCAN:suffix = "GC";
                    break;
                case GRNRET:
                    suffix = "GR";
                    break;
                case GRNRETCAN:
                    suffix = "CRC";
                    break;
                case I:
                    suffix = "W";
                    break;
                case ICAN:
                    suffix = "WC";
                    break;
                case INWCAN:
                    suffix = "WC";
                    break;
                case INWFINAL:
                    suffix = "WF";
                    break;
                case INWINTRIM:
                    suffix = "WI";
                    break;
                case INWPAY:
                    suffix = "WA";
                    break;
                case INWPRO:
                    suffix = "WP";
                    break;
                case INWREF:break;
                case INWREFCAN:break;
                case INWSER:break;
                case ISS:break;
                case ISSCAN:break;
                case MJADJ:break;
                case NONE:break;
                case PACK:break;
                case PHCAN:break;
                case PHDIRRET:break;
                case PHISSCAN:break;
                case PHISSRET:break;
                case PHISSUE:break;
                case PHISSUEREQ:break;
                case PHPUR:break;
                case PHRET:break;
                case PHSAL:break;
                case PHTI:break;
                case PHTICAN:break;
                case PHTR:break;
                case PHTRCAN:break;
                case PHTRQ:break;
                case PO:break;
                case POCAN:break;
                case POR:break;
                case SALE: suffix = "S"; break;
                case SALCAN: suffix = "SC"; break;
                default:
                    suffix = this.toString();
            }

            return suffix;
        }
    }
}
