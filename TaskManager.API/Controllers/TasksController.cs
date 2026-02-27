using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TaskManager.API.Data;
using TaskManager.API.Models;

namespace TaskManager.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TasksController : ControllerBase
{
    private readonly AppDbContext _context;

    public TasksController(AppDbContext context)
    {
        _context = context;
    }

    // BUSCAR TODAS AS TAREFAS
    [HttpGet]
    public async Task<ActionResult<IEnumerable<TaskItem>>> GetTasks()
    {
        return await _context.Tasks.ToListAsync();
    }

    // CRIAR UMA NOVA TAREFA
    [HttpPost]
    public async Task<ActionResult<TaskItem>> CreateTask(TaskItem task)
    {
        _context.Tasks.Add(task);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetTasks), new { id = task.Id }, task);
    }

    // DELETAR TAREFA
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteTask(int id)
    {
        // 1. Busca a tarefa no banco pelo ID
        var task = await _context.Tasks.FindAsync(id);

        // 2. Se for nulo, retorna 404
        if (task == null)
        {
            return NotFound();
        }

        // 3. Se achou, remove do banco
        _context.Tasks.Remove(task);

        // 4. Salva a mudança de fato
        await _context.SaveChangesAsync();

        return NoContent(); // Retorna 204 (Sucesso, mas sem conteúdo para exibir)
    }

    // ATUALIZAR TAREFA
    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateTask(int id, TaskItem task)
    {
        // Segurança: o ID da URL deve ser igual ao ID do objeto enviado
        if (id != task.Id)
        {
            return BadRequest("O ID enviado não bate com o ID da tarefa.");
        }

        // Informa ao Entity Framework que essa tarefa foi modificada
        _context.Entry(task).State = EntityState.Modified;

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            // Se der erro ao salvar (ex: a tarefa foi deletada por outro ao mesmo tempo)
            if (!_context.Tasks.Any(t => t.Id == id))
            {
                return NotFound();
            }
            throw;
        }

        return NoContent();
    }
}