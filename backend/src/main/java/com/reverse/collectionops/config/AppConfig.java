package com.reverse.collectionops.config;

import com.reverse.collectionops.mapper.BookingMapper;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class AppConfig {

    /**
     * Explicit bean registration for BookingMapper.
     * Redundant when @Component scan works, but guarantees Spring
     * always finds the mapper regardless of IDE / build tool behaviour.
     */
    @Bean
    public BookingMapper bookingMapper() {
        return new BookingMapper();
    }

    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/api/**")
                        .allowedOrigins("http://localhost:4200", "http://localhost:3000")
                        .allowedMethods("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS")
                        .allowedHeaders("*")
                        .allowCredentials(true);
            }
        };
    }

    @Bean
    public OpenAPI customOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("REVERSE Collection Operations API")
                        .version("1.0.0")
                        .description("REST API for managing reusable packaging collection bookings")
                        .contact(new Contact()
                                .name("REVERSE Engineering Team")
                                .email("engineering@reverse.com")));
    }
}
