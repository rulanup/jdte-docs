package com.jdte.setup.config;

import java.util.List;

import net.neoforged.neoforge.common.ModConfigSpec;

public class SampleConfig {
    private static final int MAX_MULT = 64;

    public final ModConfigSpec.IntValue alpha;
    public final ModConfigSpec.BooleanValue flag;
    public final ModConfigSpec.ConfigValue<List<? extends String>> list;
    public final ModConfigSpec.LongValue orphan;
    public final ModConfigSpec.IntValue scaled;
    public final ModConfigSpec.IntValue a;
    public final ModConfigSpec.IntValue b;

    public SampleConfig(ModConfigSpec.Builder builder) {
        builder.comment("Sample Settings").translation("config.jdte.jdte.sample").push("sample");
        alpha = builder.comment("Alpha setting").translation("config.jdte.jdte.sample.alpha").defineInRange("alpha", 1_000, 1, Integer.MAX_VALUE);
        flag = builder.define("flag", true);
        list = builder.comment("List setting").translation("config.jdte.jdte.sample.list").defineListAllowEmpty("list", List.of());
        orphan = builder.defineInRange("orphan", 67_108_864L, 1L, Long.MAX_VALUE);
        scaled = builder.defineInRange("scaled", MAX_MULT, 1, 512);
        a = intValue(builder, "helperA", 46_080);
        b = intValue(builder, "helperB", 4_608_000);
        builder.pop();
    }

    private static ModConfigSpec.IntValue intValue(ModConfigSpec.Builder builder, String name, int def) { return builder.translation("config.jdte.jdte.sample." + name).defineInRange(name, def, 1, Integer.MAX_VALUE); }
}
