import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

public class main {

    public static void main(String[] args) {

        List<Superheroe> liga = new ArrayList<>();

        liga.add(new Superheroe("Spider-Man", "Lanza telarañas", false, 85));
        liga.add(new Superheroe("Superman", "Vuela y tiene superpoderes", true, 98));
        liga.add(new Superheroe("Batman", "Detective y millonario", true, 72));
        liga.add(new Superheroe("Wonder Woman", "Guerrera amazona", true, 90));
        liga.add(new Superheroe("Iron Man", "Genio con armadura tecnológica", false, 88));

        // Ejercicio 1: superhéroes con capa
        System.out.println("Superhéroes que tienen capa:");
        liga.stream()
                .filter(Superheroe::isTieneCapa)
                .forEach(System.out::println);

        // Ejercicio 2: nombres en mayúsculas y ordenados
        System.out.println("\nNombres en mayúsculas, ordenados:");
        liga.stream()
                .map(Superheroe::getNombre)
                .map(String::toUpperCase)
                .sorted()
                .forEach(System.out::println);

        // Ejercicio 3: superhéroe con mayor poder
        System.out.println("\nSuperhéroe con mayor poder:");
        liga.stream()
                .max(Comparator.comparingInt(Superheroe::getPoder))
                .ifPresent(System.out::println);

        // Ejercicio 4: poder promedio
        double promedio = liga.stream()
                .mapToInt(Superheroe::getPoder)
                .average()
                .orElse(0);

        System.out.println("\nPoder promedio de la liga: " + promedio);

        // Ejercicio 5: agrupar por capa
        Map<Boolean, List<Superheroe>> agrupados = liga.stream()
                .collect(Collectors.partitioningBy(Superheroe::isTieneCapa));

        System.out.println("\nCon capa:");
        agrupados.get(true).forEach(System.out::println);

        System.out.println("\nSin capa:");
        agrupados.get(false).forEach(System.out::println);
    }
}