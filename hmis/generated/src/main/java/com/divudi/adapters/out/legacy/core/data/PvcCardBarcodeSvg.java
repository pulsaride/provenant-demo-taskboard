package com.divudi.adapters.out.legacy.core.data;

import java.util.Locale;
import org.krysalis.barcode4j.BarcodeDimension;
import org.krysalis.barcode4j.HumanReadablePlacement;
import org.krysalis.barcode4j.TextAlignment;
import org.krysalis.barcode4j.impl.AbstractBarcodeBean;
import org.krysalis.barcode4j.impl.codabar.CodabarBean;
import org.krysalis.barcode4j.impl.code128.Code128Bean;
import org.krysalis.barcode4j.impl.code39.Code39Bean;
import org.krysalis.barcode4j.impl.int2of5.Interleaved2Of5Bean;
import org.krysalis.barcode4j.impl.upcean.EAN13Bean;
import org.krysalis.barcode4j.impl.upcean.EAN8Bean;
import org.krysalis.barcode4j.impl.upcean.UPCABean;
import org.krysalis.barcode4j.impl.upcean.UPCEBean;

public final class PvcCardBarcodeSvg {

    private PvcCardBarcodeSvg() {
    }

    // TODO(body: nested_supertype_dropped)
    public static String render(String type, String value, double widthMm, double heightMm) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for render — see lower::lir's module docs");
    }

    static AbstractBarcodeBean beanFor(String type) {
        if (type == null) {
            return null;
        }
        switch (type.trim().toLowerCase(Locale.ROOT)) {
            case "code128":
                return new Code128Bean();
            case "code39":
                return new Code39Bean();
            case "int2of5":
                return new Interleaved2Of5Bean();
            case "codabar":
                return new CodabarBean();
            case "ean13":
                return new EAN13Bean();
            case "ean8":
                return new EAN8Bean();
            case "upca":
                return new UPCABean();
            case "upce":
                return new UPCEBean();
            default:
                return null;
        }
    }

    // TODO(nested_supertype_dropped: AbstractCanvasProvider)
    private static final class SvgCanvas {

        // TODO(body: nested_type_body_not_emitted)
        SvgCanvas() {
            throw new com.divudi.domain.provenant.engine.EngineStubException("not implemented");
        }
        // TODO(initializer: unsupported_form)
        private StringBuilder rects;

        // TODO(annotation: Override)
        // TODO(body: nested_type_body_not_emitted)
        public void deviceFillRect(double x, double y, double w, double h) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for deviceFillRect — see lower::lir's module docs");
        }

        // TODO(annotation: Override)
        public void deviceText(String text, double x1, double x2, double y1, String fontName, double fontSize, TextAlignment textAlign) {
        }
    }
}
