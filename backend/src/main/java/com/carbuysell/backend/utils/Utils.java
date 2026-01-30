package com.carbuysell.backend.utils;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;

import org.apache.commons.codec.binary.Hex;

public class Utils {

    public static String calculateRFC2104HMAC(String data, String secret) throws Exception {
        String HMAC_SHA256 = "HmacSHA256";

        Mac mac = Mac.getInstance(HMAC_SHA256);
        SecretKeySpec secretKey = new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8), HMAC_SHA256);
        mac.init(secretKey);

        byte[] hmacData = mac.doFinal(data.getBytes(StandardCharsets.UTF_8));

        return Hex.encodeHexString(hmacData);
    }
}