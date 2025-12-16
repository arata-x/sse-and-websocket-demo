package dev.aratax.realtime;

import java.time.Duration;
import java.time.Instant;
import java.time.format.DateTimeFormatter;
import java.util.Map;

import org.jboss.resteasy.reactive.RestStreamElementType;

import io.quarkus.qute.Template;
import io.quarkus.qute.TemplateInstance;
import io.smallrye.mutiny.Multi;
import jakarta.inject.Inject;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;

@Path("/sse")
public class SseResource {

    @Inject
    Template sse;

    @GET
    @Produces(MediaType.TEXT_HTML)
    public TemplateInstance get() {
        return sse.instance().data("name", "World");
    }

    @GET
    @Path("/stream")
    @Produces("text/event-stream")
    @RestStreamElementType("application/json")
    public Multi<Map<String, String>> streamEvents() {
        return Multi.createFrom().ticks().every(Duration.ofSeconds(1))
                .map(tick -> Map.of(
                        "event", "tick",
                        "time", DateTimeFormatter.ISO_INSTANT.format(Instant.now())
                ));
    }
}

