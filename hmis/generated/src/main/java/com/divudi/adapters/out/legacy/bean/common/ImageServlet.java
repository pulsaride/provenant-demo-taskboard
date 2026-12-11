package com.divudi.adapters.out.legacy.bean.common;

import com.divudi.core.entity.Patient;
import jakarta.inject.Inject;
import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.io.PrintWriter;
import com.divudi.bean.common.PatientController;

// TODO(constructor_injection: ctor_injection_inheritance)
@WebServlet(value = "/image/*")
public class ImageServlet extends HttpServlet {

    @Inject
    PatientController patientController;

    protected void processRequest(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        response.setContentType("text/html;charset=UTF-8");
        try ( PrintWriter out = response.getWriter()) {
            /* TODO output your page here. You may use following sample code. */
            out.println("<!DOCTYPE html>");
            out.println("<html>");
            out.println("<head>");
            out.println("<title>Servlet ImageServlet</title>");
            out.println("</head>");
            out.println("<body>");
            out.println("<h1>Servlet ImageServlet at " + request.getContextPath() + "</h1>");
            out.println("</body>");
            out.println("</html>");
        }
    }

    // TODO(annotation: Override)
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        String patientId = request.getPathInfo().substring(1); // Extract patient ID from URL
        Patient patient = patientController.findPatientById(patientId);

        if (patient != null && patient.getBaImage() != null) {
            response.setContentType(patient.getFileType());
            response.setContentLength(patient.getBaImage().length);
            response.getOutputStream().write(patient.getBaImage());
        } else {
            response.sendError(HttpServletResponse.SC_NOT_FOUND); // Handle missing image
        }
    }

    // TODO(annotation: Override)
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        processRequest(request, response);
    }

    // TODO(annotation: Override)
    public String getServletInfo() {
        return "Short description";
    }
}
