package com.socialpostple.socialpost;

import java.io.IOException;
import java.util.Map;

import org.springframework.context.annotation.Profile;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;

@RestController
@Profile("prod")
public class CloudinaryImageController {

    private final Cloudinary cloudinary;

    public CloudinaryImageController(Cloudinary cloudinary) {
        this.cloudinary = cloudinary;
    }

    @PostMapping("/api/upload")
    public String uploadImage(
            @RequestParam("image") MultipartFile image) {

        if (image == null || image.isEmpty()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Please select an image");
        }

        if (image.getSize() > 5 * 1024 * 1024) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Image must be under 5 MB");
        }

        String contentType = image.getContentType();
        String originalName = image.getOriginalFilename();

        boolean validType =
                "image/jpeg".equalsIgnoreCase(contentType)
                || "image/png".equalsIgnoreCase(contentType);

        boolean validExtension =
                originalName != null &&
                originalName.matches("(?i).+\\.(jpg|jpeg|png)$");

        if (!validType || !validExtension) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Only JPG and PNG images are allowed");
        }

        try {
            Map<?, ?> result = cloudinary.uploader().upload(
                    image.getBytes(),
                    ObjectUtils.asMap(
                            "resource_type", "image",
                            "folder", "socialpost"
                    )
            );

            return result.get("secure_url").toString();

        } catch (IOException | RuntimeException e) {
            throw new ResponseStatusException(
                    HttpStatus.INTERNAL_SERVER_ERROR,
                    "Image upload failed");
        }
    }
}