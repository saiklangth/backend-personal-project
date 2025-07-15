import prisma from "../config/prisma.config.js";

export const createProject = async (req, res, next) => {
  try {
    const { name } = req.body
    const project = await prisma.project.create({
      data: { name: name }
    })
    res.json({ message: `Create Project success` })
  } catch (error) {
    next(error)
  }
}

// export const listProject = async (req, res, next) => {
//   try {
//     const project = await prisma.project.findMany()
//     res.json({ project })
//   } catch (error) {
//     next(error)
//   }
// }

export const listProject = async (req, res, next) => {
  try {
    const { name, status } = req.query
    const project = await prisma.project.findMany({
      where: {
        ...(name && { name: { contains: name } }),
        ...(status && { status }),
      },
      // orderBy: { createdAt: 'desc' }
    })
    res.json({ project })
  } catch (error) {
    next(error)
  }
}

export const getProjectId = async (req, res, next) => {
  try {
    const { id } = req.params
    const project = await prisma.project.findFirst({
      where: { id: Number(id) }
    })
    res.json({ project })
  } catch (error) {
    next(error)
  }
}

export const updateProject = async (req, res, next) => {
  try {
    const { id } = req.params
    const { name } = req.body
    const project = await prisma.project.update({
      where: { id: Number(id) },
      data: { name: name }
    })
    res.json({ message: 'Update Project success' })
  } catch (error) {
    next(error)
  }
}

export const removeProject = async (req, res, next) => {
  try {
    const { id } = req.params
    const project = await prisma.project.delete({
      where: { id: Number(id) }
    })
    res.json({ message: `Delete Project ${project.name} success` })
  } catch (error) {
    next(error)
  }
}