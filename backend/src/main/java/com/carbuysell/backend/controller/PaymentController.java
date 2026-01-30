package com.carbuysell.backend.controller;

import com.carbuysell.backend.model.Order;
import com.carbuysell.backend.repository.OrderRepository;
import com.carbuysell.backend.utils.Utils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.Map;

@RestController
@RequestMapping("/api/payment")
@CrossOrigin(origins = "*")
public class PaymentController {

    @Autowired
    private OrderRepository orderRepository;

    @PostMapping("/verify")
    public ResponseEntity<?> verifyPayment(@RequestBody Map<String, String> data) {
        try {
            String orderId = data.get("razorpay_order_id");
            String paymentId = data.get("razorpay_payment_id");
            String signature = data.get("razorpay_signature");

            // Replace this with your Razorpay secret key securely
            String secret = "0u4VnI33BBwVCEPPDX7LAuWy";

            String generatedSignature = Utils.calculateRFC2104HMAC(orderId + "|" + paymentId, secret);

            if (generatedSignature.equals(signature)) {
                Order order = new Order();
                order.setProductName(data.get("productName"));
                order.setAmount(Double.parseDouble(data.get("amount")));
                order.setRazorpayOrderId(orderId);
                order.setRazorpayPaymentId(paymentId);
                order.setRazorpaySignature(signature);
                order.setStatus("PAID");
                order.setPaymentDate(LocalDateTime.now());
                order.setBuyerEmail(data.get("email"));

                orderRepository.save(order);

                return ResponseEntity.ok("✅ Payment verified and order saved.");
            } else {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("❌ Invalid signature");
            }

        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("❌ Server Error: " + e.getMessage());
        }
    }
}