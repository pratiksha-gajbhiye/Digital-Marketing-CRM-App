package com.clientAndEmpApp.util;

import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.util.UUID;

@Component
public class FileStorageUtil {

    private final String UPLOAD_DIR = "uploads/communication/";

    public String saveFile(MultipartFile file) {
        try {
            File dir = new File(UPLOAD_DIR);
            if (!dir.exists()) dir.mkdirs();

            String fileName = UUID.randomUUID() + "_" + file.getOriginalFilename();
            File dest = new File(UPLOAD_DIR + fileName);
            file.transferTo(dest);

            return "/files/" + fileName; // Return relative URL
        } catch (IOException e) {
            throw new RuntimeException("File upload failed", e);
        }
    }
}
