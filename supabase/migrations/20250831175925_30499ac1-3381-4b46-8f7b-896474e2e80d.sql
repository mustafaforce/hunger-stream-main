-- Insert default notification templates (fixing JSON syntax)
INSERT INTO public.notification_templates (name, subject, body, type, variables) VALUES
('order_confirmed', 'Order Confirmed - {{order_number}}', 
 'Your order {{order_number}} has been confirmed and is being prepared by {{restaurant_name}}. Estimated delivery time: {{estimated_delivery_time}}.', 
 'email', '{"order_number": "", "restaurant_name": "", "estimated_delivery_time": ""}'),
('order_preparing', 'Your Order is Being Prepared - {{order_number}}', 
 'Good news! {{restaurant_name}} is now preparing your order {{order_number}}. It will be ready soon!', 
 'email', '{"order_number": "", "restaurant_name": ""}'),
('order_ready', 'Order Ready for Pickup/Delivery - {{order_number}}', 
 'Your order {{order_number}} is ready! {{delivery_message}}', 
 'email', '{"order_number": "", "delivery_message": ""}'),
('order_delivered', 'Order Delivered - {{order_number}}', 
 'Your order {{order_number}} has been delivered. We hope you enjoyed your meal! Please consider leaving a review.', 
 'email', '{"order_number": ""}');