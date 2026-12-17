package com.mycompany.capacitor.kiwi;

import com.getcapacitor.Logger;

public class CapacitorKiwi {

    public String echo(String value) {
        Logger.info("Echo", value);
        return value;
    }
}
