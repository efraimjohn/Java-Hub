# Tasks for Grok — Java hub verification

Paste the whole file, or one task at a time. Each task says what to return. Rules for all tasks:

- Use only the official page named in the task. If it will not load, say "could not load" — do not substitute another site or answer from memory.
- Quote the exact text you rely on and give the URL.
- If you are not sure, say so. A wrong confident answer is worse than "unknown".

---

## Task 1 — Oracle exam facts (official pages only)

Open Oracle University's official exam pages for:

- **1Z0-830** — Java SE 21 Developer Professional
- **1Z0-829** — Java SE 17 Developer

For each exam return this table, quoting Oracle's wording:

| Field | Value on Oracle's page | Exact quote |
|---|---|---|
| Exam title | | |
| Price (USD) | | |
| Duration (minutes) | | |
| Number of questions | | |
| Passing score | | |
| Format (multiple choice etc.) | | |
| Delivery (online proctored / test centre) | | |
| How to buy and schedule | | |
| Where the result and certificate appear | | |

Then list **every exam topic heading and its sub-bullets** exactly as Oracle writes them, and give the page URL.

Values I currently show, to confirm or correct: 1Z0-830 = 50 questions, 120 minutes, 68%, US$245. 1Z0-829 = 50 questions, 90 minutes, 68%, US$245.

---

## Task 2 — Spring exam facts (Broadcom pages only)

Open Broadcom's official certification page and exam guide for **2V0-72.22 — Spring Professional Develop / Spring Certified Professional**. Return, with quotes and URLs:

1. The current official name of the exam and of the certification.
2. Price in USD.
3. Number of questions, duration, passing score.
4. Which **Spring Framework** and **Spring Boot** versions the exam is based on.
5. How to register (Broadcom account, voucher, Pearson VUE) and whether online proctoring is offered.
6. Whether the certification expires.

Values I currently show: 60 items, 130 minutes, scaled pass mark 300, delivered by Pearson VUE. From third-party sites only (please confirm or correct from Broadcom): about US$250, based on Spring Framework 5.3 and Spring Boot 2.7.

---

## Task 3 — Compile the Spring, JPA and Jakarta EE code drills

First answer this: **can you create a Maven project, download dependencies from Maven Central, and run `mvn compile`?** If not, stop here and say so.

If yes:

1. Create a Spring Boot **3.3.x** project on Java 21 with these starters: `web`, `data-jpa`, `validation`, `security`, `oauth2-resource-server`, `aop`, `actuator`, `test`, plus `com.h2database:h2`, `org.springframework.retry:spring-retry`, `io.github.resilience4j:resilience4j-spring-boot3`, `com.fasterxml.jackson.datatype:jackson-datatype-jsr310`, `com.github.ben-manes.caffeine:caffeine`.
2. For each drill below, put the solution code into the project and make it compile. The drills are fragments, so you will need to **add small stub classes** for the domain types they mention (`Order`, `OrderDto`, `OrderService`, `OrderRepository`, `Product`, `Account`, `Customer`, and so on). Keep stubs minimal.
3. Compile. For the test drills, also run the tests if you can make them pass with trivial stub behaviour.
4. For the drills marked **(Jakarta EE API)**, add `jakarta.jakartaee-api:10.0.0` with `provided` scope and compile only.

Return a table with one row per drill id:

| Drill id | Compiles? | Change needed to the drill's own code (not to your stubs) | Exact compiler error before the change |
|---|---|---|---|

Important: only report a problem when **the drill's own code** is wrong (wrong annotation, wrong method name, wrong import, wrong signature, API that does not exist in that version). Missing stub types are not problems. If a drill compiles as written, say "yes, unchanged".

Also tell me the exact Spring Boot, Spring Framework and Spring Security versions you compiled against.

### Drills

#### spring-1.3/d1 — Spring · Choosing between beans
Task given to the learner: Two `Notifier` beans exist: `EmailNotifier` (default) and `SmsNotifier`. Show both the default and the explicit injection.
Solution to verify:
```java
@Component @Primary
class EmailNotifier implements Notifier { }

@Component("sms")
class SmsNotifier implements Notifier { }

@Service
class AlertService {
    private final Notifier standard;       // EmailNotifier: the primary
    private final Notifier urgent;

    AlertService(Notifier standard, @Qualifier("sms") Notifier urgent) {
        this.standard = standard;
        this.urgent = urgent;
    }
}
```

#### spring-2.1/d1 — Spring · XML configuration
Task given to the learner: Convert this XML bean definition to Java configuration.
Starting code:
```java
<bean id="dataSource" class="com.zaxxer.hikari.HikariDataSource" destroy-method="close">
    <property name="jdbcUrl" value="${db.url}"/>
    <property name="username" value="${db.user}"/>
</bean>
<bean id="orderDao" class="com.shop.OrderDao">
    <constructor-arg ref="dataSource"/>
</bean>
```
Solution to verify:
```java
@Configuration
@PropertySource("classpath:db.properties")
public class DataConfig {

    @Bean(destroyMethod = "close")
    public DataSource dataSource(@Value("${db.url}") String url, @Value("${db.user}") String user) {
        HikariDataSource ds = new HikariDataSource();
        ds.setJdbcUrl(url);
        ds.setUsername(user);
        return ds;
    }

    @Bean
    public OrderDao orderDao(DataSource dataSource) {
        return new OrderDao(dataSource);
    }
}
```

#### spring-3.1/d1 — Spring · Self-invocation skips the proxy
Task given to the learner: place() is called from a controller. The audit row is saved even when the order fails. Why does REQUIRES_NEW not help, and how do you fix it?
Starting code:
```java
@Service
class OrderService {
    @Transactional
    public void place(Order o) {
        audit(o);                 // internal call
        repo.save(o);
    }
    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void audit(Order o) { auditRepo.save(new Audit(o)); }
}
```
Solution to verify:
```java
@Service
class OrderService {
    private final AuditService audits;       // a separate bean, so the call goes through its proxy
    @Transactional
    public void place(Order o) {
        audits.audit(o);
        repo.save(o);
    }
}
@Service
class AuditService {
    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void audit(Order o) { auditRepo.save(new Audit(o)); }
}
```

#### spring-3.3/d1 — Spring · Writing an aspect
Task given to the learner: Write an aspect that logs the execution time of every public method in classes annotated `@Service`.
Solution to verify:
```java
@Aspect
@Component
class TimingAspect {
    private static final Logger log = LoggerFactory.getLogger(TimingAspect.class);

    @Around("within(@org.springframework.stereotype.Service *)")
    Object time(ProceedingJoinPoint pjp) throws Throwable {
        long start = System.nanoTime();
        try {
            return pjp.proceed();                         // must return the result
        } finally {
            long ms = (System.nanoTime() - start) / 1_000_000;
            log.info("{} took {} ms", pjp.getSignature().toShortString(), ms);
        }
    }
}
```

#### spring-4.5/d1 — Spring · Startup and shutdown hooks
Task given to the learner: Bind `shop.mail.host`, `shop.mail.port` and `shop.mail.from` to a validated, immutable configuration class.
Solution to verify:
```java
@ConfigurationProperties(prefix = "shop.mail")
@Validated
public record MailProperties(
        @NotBlank String host,
        @Min(1) @Max(65535) int port,
        @Email String from) { }

@SpringBootApplication
@ConfigurationPropertiesScan
class App { }
```

#### spring-5.3/d1 — Spring · Surprises after upgrading
Task given to the learner: This Boot 2 security configuration does not compile on Boot 3. Rewrite it.
Starting code:
```java
@Configuration
public class SecurityConfig extends WebSecurityConfigurerAdapter {
    @Override
    protected void configure(HttpSecurity http) throws Exception {
        http.authorizeRequests()
            .antMatchers("/public/**").permitAll()
            .anyRequest().authenticated()
            .and().formLogin();
    }
}
```
Solution to verify:
```java
@Configuration
public class SecurityConfig {
    @Bean
    SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        return http
            .authorizeHttpRequests(a -> a
                .requestMatchers("/public/**").permitAll()
                .anyRequest().authenticated())
            .formLogin(Customizer.withDefaults())
            .build();
    }
}
```

#### spring-6.2/d1 — Spring · Controllers, binding, validation
Task given to the learner: Write a REST endpoint `POST /api/orders` that validates the body, saves the order and returns 201 with a Location header.
Solution to verify:
```java
record NewOrder(@NotBlank String sku, @Min(1) int qty) { }

@RestController
@RequestMapping("/api/orders")
class OrderController {
    private final OrderService service;
    OrderController(OrderService service) { this.service = service; }

    @PostMapping
    ResponseEntity<OrderDto> create(@Valid @RequestBody NewOrder body) {
        OrderDto saved = service.create(body);
        URI location = ServletUriComponentsBuilder.fromCurrentRequest()
                .path("/{id}").buildAndExpand(saved.id()).toUri();
        return ResponseEntity.created(location).body(saved);
    }
}
```

#### spring-6.3/d1 — Spring · Global error handling
Task given to the learner: Write a global handler that turns `OrderNotFoundException` into 404 and validation failures into 400 with field messages.
Solution to verify:
```java
@RestControllerAdvice
class ApiErrors {

    @ExceptionHandler(OrderNotFoundException.class)
    ProblemDetail notFound(OrderNotFoundException e) {
        return ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, e.getMessage());
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    ProblemDetail invalid(MethodArgumentNotValidException e) {
        ProblemDetail pd = ProblemDetail.forStatus(HttpStatus.BAD_REQUEST);
        pd.setProperty("errors", e.getBindingResult().getFieldErrors().stream()
                .collect(Collectors.toMap(FieldError::getField,
                         f -> String.valueOf(f.getDefaultMessage()), (a, b) -> a)));
        return pd;
    }
}
```

#### spring-7.2/d1 — Spring · Propagation in practice
Task given to the learner: The payment row is saved even though the transfer fails with an exception. Fix it.
Starting code:
```java
@Transactional
public void transfer(Long from, Long to, BigDecimal amt) throws InsufficientFundsException {
    payments.save(new Payment(from, to, amt));
    if (balance(from).compareTo(amt) < 0) throw new InsufficientFundsException();   // checked
    move(from, to, amt);
}
```
Solution to verify:
```java
@Transactional(rollbackFor = InsufficientFundsException.class)
public void transfer(Long from, Long to, BigDecimal amt) throws InsufficientFundsException { … }

// or make the exception unchecked
class InsufficientFundsException extends RuntimeException { }
```

#### spring-7.6/d1 — Spring · Modifying queries, locks and streaming
Task given to the learner: After this bulk update, entities already loaded in the same transaction still show the old status. Fix it.
Starting code:
```java
@Query("update Order o set o.status = 'EXPIRED' where o.createdAt < :cutoff")
int expire(@Param("cutoff") Instant cutoff);
```
Solution to verify:
```java
@Modifying(clearAutomatically = true, flushAutomatically = true)
@Query("update Order o set o.status = 'EXPIRED' where o.createdAt < :cutoff")
int expire(@Param("cutoff") Instant cutoff);
```

#### spring-8.3/d1 — Spring · Authorization and method security
Task given to the learner: Configure security so `/actuator/health` and `POST /api/auth/login` are public, `/api/admin/**` needs role ADMIN, and everything else needs authentication, for a stateless API.
Solution to verify:
```java
@Configuration
@EnableMethodSecurity
class SecurityConfig {
    @Bean
    SecurityFilterChain api(HttpSecurity http) throws Exception {
        return http
            .csrf(csrf -> csrf.disable())                                   // stateless, token-based
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(a -> a
                .requestMatchers("/actuator/health").permitAll()
                .requestMatchers(HttpMethod.POST, "/api/auth/login").permitAll()
                .requestMatchers("/api/admin/**").hasRole("ADMIN")
                .anyRequest().authenticated())
            .oauth2ResourceServer(o -> o.jwt(Customizer.withDefaults()))
            .build();
    }
}
```

#### spring-9.1/d1 — Spring · JUnit 5 essentials
Task given to the learner: Write a JUnit 5 parameterized test checking that `PriceCalculator.discount(qty)` returns 0 for 1 to 9 items, 5 for 10 to 49 and 10 for 50 or more.
Solution to verify:
```java
class PriceCalculatorTest {
    private final PriceCalculator calc = new PriceCalculator();

    @ParameterizedTest(name = "qty {0} gives {1}%")
    @CsvSource({ "1, 0", "9, 0", "10, 5", "49, 5", "50, 10", "500, 10" })
    void discountByQuantity(int qty, int expected) {
        assertEquals(expected, calc.discount(qty));
    }

    @Test
    void rejectsZeroQuantity() {
        assertThrows(IllegalArgumentException.class, () -> calc.discount(0));
    }
}
```

#### spring-9.2/d1 — Spring · Mockito essentials
Task given to the learner: Unit-test `OrderService.place(order)`: it must save the order and send one confirmation email. Use Mockito, no Spring context.
Solution to verify:
```java
@ExtendWith(MockitoExtension.class)
class OrderServiceTest {
    @Mock OrderRepository repo;
    @Mock MailSender mail;
    @InjectMocks OrderService service;

    @Test
    void savesAndNotifies() {
        Order order = new Order("TEE", 2);
        when(repo.save(order)).thenReturn(order);

        service.place(order);

        verify(repo).save(order);
        verify(mail, times(1)).sendConfirmation(order);
        verifyNoMoreInteractions(mail);
    }
}
```

#### spring-10.1/d1 — Spring · Test slices
Task given to the learner: Write a `@WebMvcTest` for `GET /api/orders/{id}`: 200 with the sku when found, 404 when the service throws `OrderNotFoundException`.
Solution to verify:
```java
@WebMvcTest(OrderController.class)
class OrderControllerTest {
    @Autowired MockMvc mvc;
    @MockBean OrderService service;          // @MockitoBean on Spring Boot 3.4+

    @Test
    void returnsOrder() throws Exception {
        when(service.get(1L)).thenReturn(new OrderDto(1L, "TEE", 2));
        mvc.perform(get("/api/orders/1"))
           .andExpect(status().isOk())
           .andExpect(jsonPath("$.sku").value("TEE"));
    }

    @Test
    void notFound() throws Exception {
        when(service.get(9L)).thenThrow(new OrderNotFoundException(9L));
        mvc.perform(get("/api/orders/9")).andExpect(status().isNotFound());
    }
}
```

#### spring-11.1/d1 — Spring · Async, scheduling, caching
Task given to the learner: `report()` is supposed to run in the background, but the caller still waits for it. Why?
Starting code:
```java
@Service
public class ReportService {
    public void requestReport(long id) {
        report(id);                       // expected to return at once
    }
    @Async
    public void report(long id) { /* slow */ }
}
```
Solution to verify:
```java
@Configuration
@EnableAsync                              // 1. async support must be enabled
class AsyncConfig { }

@Service
public class ReportService {
    private final ReportWorker worker;    // 2. call through another bean, not this
    public ReportService(ReportWorker worker) { this.worker = worker; }
    public void requestReport(long id) { worker.report(id); }
}

@Service
class ReportWorker {
    @Async
    public CompletableFuture<Void> report(long id) { /* slow */ return CompletableFuture.completedFuture(null); }
}
```

#### spring-11.2/d1 — Spring · Resilience4j
Task given to the learner: Protect a call to the pricing service with a timeout, a retry and a circuit breaker using Resilience4j annotations, with a fallback price.
Solution to verify:
```java
@Service
public class PricingClient {

    @CircuitBreaker(name = "pricing", fallbackMethod = "fallbackPrice")
    @Retry(name = "pricing")
    public Price quote(String sku) {
        return restClient.get().uri("/prices/{sku}", sku).retrieve().body(Price.class);
    }

    Price fallbackPrice(String sku, Throwable cause) {
        return Price.listPrice(sku);                     // degraded but usable answer
    }
}

# application.yml
resilience4j:
  retry.instances.pricing: { max-attempts: 3, wait-duration: 200ms }
  circuitbreaker.instances.pricing: { failure-rate-threshold: 50, wait-duration-in-open-state: 10s }
```

#### jee-1.2/d1 — Jakarta EE / JPA · The javax → jakarta line
Task given to the learner: After moving to Spring Boot 3 / Jakarta EE 10 this class no longer compiles. Fix the imports.
Starting code:
```java
import javax.persistence.Entity;
import javax.persistence.Id;
import javax.validation.constraints.NotNull;
import javax.servlet.http.HttpServletRequest;
import javax.sql.DataSource;
```
Solution to verify:
```java
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.validation.constraints.NotNull;
import jakarta.servlet.http.HttpServletRequest;
import javax.sql.DataSource;          // unchanged: part of Java SE, not Jakarta EE
```

#### jee-2.2/d1 — Jakarta EE / JPA · JNDI data sources **(Jakarta EE API)**
Task given to the learner: Inject a server-managed data source named `jdbc/ShopDS` in a Jakarta EE class, and show the equivalent Spring Boot property.
Solution to verify:
```java
@Resource(lookup = "jdbc/ShopDS")
private DataSource dataSource;

# Spring Boot (WAR deployed on the app server)
spring.datasource.jndi-name=java:comp/env/jdbc/ShopDS
```

#### jee-3.2/d1 — Jakarta EE / JPA · Filters, listeners, scopes **(Jakarta EE API)**
Task given to the learner: Write a servlet filter that puts a correlation id into the logging context for each request and always removes it afterwards.
Solution to verify:
```java
@WebFilter("/*")
public class CorrelationFilter implements Filter {
    @Override
    public void doFilter(ServletRequest req, ServletResponse res, FilterChain chain)
            throws IOException, ServletException {
        String id = Optional.ofNullable(((HttpServletRequest) req).getHeader("X-Correlation-Id"))
                .orElse(UUID.randomUUID().toString());
        MDC.put("correlationId", id);
        ((HttpServletResponse) res).setHeader("X-Correlation-Id", id);
        try {
            chain.doFilter(req, res);
        } finally {
            MDC.remove("correlationId");        // pooled thread: never leave it behind
        }
    }
}
```

#### jee-4.3/d1 — Jakarta EE / JPA · Qualifiers, producers, alternatives **(Jakarta EE API)**
Task given to the learner: Write a CDI producer that makes a configured `ObjectMapper` injectable everywhere, and inject it.
Solution to verify:
```java
@ApplicationScoped
public class JsonConfig {
    @Produces
    @ApplicationScoped
    public ObjectMapper objectMapper() {
        return new ObjectMapper().registerModule(new JavaTimeModule());
    }
}

@RequestScoped
public class OrderResource {
    @Inject ObjectMapper mapper;
}
```

#### jee-5.1/d1 — Jakarta EE / JPA · Jakarta REST resources **(Jakarta EE API)**
Task given to the learner: Write a Jakarta REST resource for `GET /orders/{id}` returning 200 with JSON or 404.
Solution to verify:
```java
@Path("/orders")
@Produces(MediaType.APPLICATION_JSON)
public class OrderResource {
    @Inject OrderService service;

    @GET
    @Path("/{id}")
    public Response get(@PathParam("id") long id) {
        return service.find(id)
                .map(o -> Response.ok(o).build())
                .orElseGet(() -> Response.status(Response.Status.NOT_FOUND).build());
    }
}
```

#### jee-6.1/d1 — Jakarta EE / JPA · Bean Validation essentials
Task given to the learner: Write a request DTO for registering a user: required name (2 to 50 characters), valid email, password of at least 12 characters, and an optional birth date that must be in the past.
Solution to verify:
```java
public record RegisterRequest(
        @NotBlank @Size(min = 2, max = 50) String name,
        @NotBlank @Email String email,
        @NotBlank @Size(min = 12) String password,
        @Past LocalDate birthDate) { }
```

#### jee-7.3/d1 — Jakarta EE / JPA · persist vs merge, find vs getReference
Task given to the learner: The price change is never written to the database. Why, and how do you fix it?
Starting code:
```java
@Transactional
public void reprice(Product detached, BigDecimal price) {
    em.merge(detached);
    detached.setPrice(price);
}
```
Solution to verify:
```java
@Transactional
public void reprice(Product detached, BigDecimal price) {
    Product managed = em.merge(detached);
    managed.setPrice(price);
}
```

#### jee-8.3/d1 — Jakarta EE / JPA · Cascades and orphan removal
Task given to the learner: Removing an item from the list leaves its row in the database. Fix the mapping.
Starting code:
```java
@Entity class Order {
    @OneToMany(mappedBy = "order", cascade = CascadeType.PERSIST)
    private List<OrderItem> items = new ArrayList<>();

    void removeItem(OrderItem i) { items.remove(i); }
}
```
Solution to verify:
```java
@Entity class Order {
    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<OrderItem> items = new ArrayList<>();

    void addItem(OrderItem i)    { items.add(i); i.setOrder(this); }
    void removeItem(OrderItem i) { items.remove(i); i.setOrder(null); }
}
```

#### jee-9.1/d1 — Jakarta EE / JPA · The N+1 problem
Task given to the learner: Listing 100 orders runs 101 queries. Fix the repository method.
Starting code:
```java
@Entity class Order {
    @ManyToOne(fetch = FetchType.LAZY) Customer customer;
}
interface OrderRepo extends JpaRepository<Order, Long> {
    List<Order> findByStatus(Status status);
}
// service: orders.forEach(o -> dto.add(o.getCustomer().getName()));
```
Solution to verify:
```java
interface OrderRepo extends JpaRepository<Order, Long> {
    @Query("select o from Order o join fetch o.customer where o.status = :status")
    List<Order> findByStatus(@Param("status") Status status);

    // or
    @EntityGraph(attributePaths = "customer")
    List<Order> findWithCustomerByStatus(Status status);
}
```

#### jee-9.4/d1 — Jakarta EE / JPA · Proxies and DTO projections
Task given to the learner: A list screen needs only order id, customer name and total. Write a query that loads just those columns into a DTO.
Solution to verify:
```java
public record OrderRow(Long id, String customerName, BigDecimal total) { }

@Query("""
       select new com.shop.OrderRow(o.id, c.name, o.total)
       from Order o join o.customer c
       where o.status = :status
       """)
List<OrderRow> findRows(@Param("status") Status status);

// or an interface projection
interface OrderView { Long getId(); String getCustomerName(); BigDecimal getTotal(); }
```

#### jee-10.1/d1 — Jakarta EE / JPA · Optimistic locking
Task given to the learner: Add optimistic locking to `Account` and show how a service should react to a conflicting update.
Solution to verify:
```java
@Entity class Account {
    @Id Long id;
    BigDecimal balance;
    @Version long version;            // checked and incremented on every update
}

@Retryable(retryFor = ObjectOptimisticLockingFailureException.class, maxAttempts = 3)
@Transactional
public void withdraw(Long id, BigDecimal amt) {
    Account a = repo.findById(id).orElseThrow();
    a.setBalance(a.getBalance().subtract(amt));
}
```

#### jee-10.5/d1 — Jakarta EE / JPA · Batch writes and schema changes
Task given to the learner: Importing 100,000 rows this way gets slower and slower and finally runs out of memory. Fix it.
Starting code:
```java
@Transactional
public void importAll(List<Row> rows) {
    for (Row r : rows) {
        em.persist(new Product(r));
    }
}
```
Solution to verify:
```java
@Transactional
public void importAll(List<Row> rows) {
    int i = 0;
    for (Row r : rows) {
        em.persist(new Product(r));
        if (++i % 50 == 0) {          // same as hibernate.jdbc.batch_size
            em.flush();
            em.clear();
        }
    }
}
```

#### jee-11.1/d1 — Jakarta EE / JPA · JTA transaction attributes **(Jakarta EE API)**
Task given to the learner: An EJB method `transfer` must run in a transaction, and its `audit` call must commit even if the transfer rolls back. Show the annotations.
Solution to verify:
```java
@Stateless
public class TransferService {
    @EJB AuditService audit;

    @TransactionAttribute(TransactionAttributeType.REQUIRED)        // the default
    public void transfer(long from, long to, BigDecimal amount) {
        audit.record(from, to, amount);
        accounts.move(from, to, amount);
    }
}

@Stateless
public class AuditService {
    @TransactionAttribute(TransactionAttributeType.REQUIRES_NEW)
    public void record(long from, long to, BigDecimal amount) { ... }
}
```

#### jee-12.1/d1 — Jakarta EE / JPA · JMS basics **(Jakarta EE API)**
Task given to the learner: Write a message-driven bean that consumes JMS messages from the queue `orders` and processes each one in a transaction.
Solution to verify:
```java
@MessageDriven(activationConfig = {
    @ActivationConfigProperty(propertyName = "destinationLookup", propertyValue = "jms/orders"),
    @ActivationConfigProperty(propertyName = "destinationType", propertyValue = "jakarta.jms.Queue")
})
public class OrderListener implements MessageListener {
    @Inject OrderService service;

    @Override
    public void onMessage(Message message) {
        try {
            service.handle(message.getBody(String.class));
        } catch (JMSException e) {
            throw new IllegalStateException(e);     // system exception: roll back, message is redelivered
        }
    }
}
```

---

## Task 4 (optional) — Oracle-specific SQL

Only if you can run SQL on a real **Oracle** database (for example Oracle Live SQL). Run each statement below after creating whatever small tables it needs, and report for each: runs as written (yes/no), and the exact error if not.

#### sql-4.4/d1 — MERGE and upserts
```sql
-- Oracle, SQL Server
MERGE INTO stock s
USING (SELECT :sku AS sku, :qty AS qty FROM dual) src
ON (s.sku = src.sku)
WHEN MATCHED THEN UPDATE SET s.qty = s.qty + src.qty
WHEN NOT MATCHED THEN INSERT (sku, qty) VALUES (src.sku, src.qty);

-- PostgreSQL
INSERT INTO stock (sku, qty) VALUES (:sku, :qty)
ON CONFLICT (sku) DO UPDATE SET qty = stock.qty + EXCLUDED.qty;
```

#### sql-6.5/d1 — Job queues in a table
```sql
-- PostgreSQL, Oracle, MySQL 8
SELECT id
FROM jobs
WHERE status = 'PENDING'
ORDER BY created_at
FETCH FIRST 1 ROW ONLY
FOR UPDATE SKIP LOCKED;
-- then, in the same transaction: UPDATE jobs SET status = 'RUNNING' WHERE id = :id
```

#### sql-7.1/d1 — Procedures, functions, packages
```sql
CREATE OR REPLACE PROCEDURE raise_salary (
    p_emp_id IN employees.id%TYPE,
    p_pct    IN NUMBER
) AS
BEGIN
    UPDATE employees
    SET salary = salary * (1 + p_pct / 100)
    WHERE id = p_emp_id;

    IF SQL%ROWCOUNT = 0 THEN
        RAISE_APPLICATION_ERROR(-20001, 'Employee ' || p_emp_id || ' not found');
    END IF;
END raise_salary;
/
```

#### sql-9.1/d1 — Pagination and top-N
```sql
-- Oracle 12c+, PostgreSQL, SQL Server 2012+ (standard)
SELECT * FROM employees ORDER BY salary DESC, id
OFFSET 20 ROWS FETCH NEXT 10 ROWS ONLY;

-- MySQL, PostgreSQL
SELECT * FROM employees ORDER BY salary DESC, id LIMIT 10 OFFSET 20;

-- Oracle 11g
SELECT * FROM (
    SELECT t.*, ROWNUM rn FROM (
        SELECT * FROM employees ORDER BY salary DESC, id
    ) t WHERE ROWNUM <= 30
) WHERE rn > 20;
```

---

## What to send back

One reply per task, with the tables filled in, the quotes, the URLs, and for Task 3 the versions used. If a task could not be done, say which and why.
