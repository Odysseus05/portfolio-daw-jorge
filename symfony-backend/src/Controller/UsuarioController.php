namespace App\Controller:
use App\Entity\Tarea;
use App\Entity\Usuario;
use Doctrine\ORM\EntityManagerInterface;
use symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use symfony\Component\HttpFoundation\JsonResponse;
use symfony\Component\HttpFoundation\Request;
use symfony\Component\Routing\Annotation\Route;

class UsuarioController extends AbstractController
{
#[Route('/api/usuario', name: 'crear_usuario', methods: ['POST'])]
public function crear(Request $request, EntityManagerInterface $em): JsonResponse
{

$data = json_decode($request->getContent(), true);
$usuario = new Usuario();
$usuario->setNombre($data['nombre']);
$usuario->setEmail($data['email']);

$em->persist($usuario);
$em->flush();

