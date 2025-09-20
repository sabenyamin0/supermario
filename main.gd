extends Node2D

# This function will be connected to the goal's body_entered signal.
func _on_goal_body_entered(body):
	# Check if the body that entered is the player.
	if body.name == "Player":
		print("You Win!")
		# Reload the current scene to restart the game.
		get_tree().reload_current_scene()
