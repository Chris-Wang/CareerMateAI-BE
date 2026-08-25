const { Router } = require('express');
const authGuard = require('../middleware/authGuard.middleware');
const userController = require('./user.controller');
const { validate } = require('../middleware/validation.middleware');
const {
  updateMeSchema,
  updateMyPasswordSchema,
  updateAvatarSchema,
} = require('./user.validation');
const { roleGuard } = require('../middleware/roleGuard.middleware');

const userRouter = Router();

userRouter.use(authGuard);

userRouter.get('/me', userController.getMe);
userRouter.patch('/me', validate(updateMeSchema), userController.updateMe);
userRouter.post(
  '/me/avatar',
  validate(updateAvatarSchema),
  userController.updateAvatar,
);
userRouter.patch(
  '/me/password',
  validate(updateMyPasswordSchema),
  userController.updateMyPassword,
);
userRouter.delete('/:id', roleGuard('admin'), userController.deleteUser);
userRouter.patch(
  '/:id/restore',
  roleGuard('admin'),
  userController.restoreUser,
);

module.exports = userRouter;
