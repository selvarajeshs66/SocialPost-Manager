
package com.socialpostple.socialpost;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.UUID;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.context.annotation.Profile;



@Profile("!prod")
@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class ImageController {

    private final Path uploadDirectory =
            Paths.get("uploads").toAbsolutePath().normalize();

    @PostMapping("/api/upload")
    public String uploadImage(
            @RequestParam("image") MultipartFile image)
            throws IOException {

        if (image.isEmpty()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Please select an image");
        }

        if (image.getSize() > 5 * 1024 * 1024) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Image must be under 5 MB");
        }

        String originalName = image.getOriginalFilename();

        if (originalName == null ||
                !originalName.matches("(?i).+\\.(jpg|jpeg|png)$")) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Only JPG and PNG images are allowed");
        }

        Files.createDirectories(uploadDirectory);

        String extension = originalName.substring(
                originalName.lastIndexOf("."));

        String fileName = UUID.randomUUID() + extension;

        Path targetPath = uploadDirectory.resolve(fileName).normalize();

        if (!targetPath.startsWith(uploadDirectory)) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Invalid filename");
        }

        Files.copy(image.getInputStream(), targetPath);

        return fileName;
    }
}
