package com.spring.spring_rest.exception;

public class StudentNotFoundException extends RuntimeException{

    private static final long serialVersionUID = -5022686366610140740L;

    public StudentNotFoundException(String message, Throwable cause) {
        super(message, cause);
    }
    
    public StudentNotFoundException(String message) {
        super(message);
    }
    
    public StudentNotFoundException(Throwable cause) {
        super(cause);
    }
}
